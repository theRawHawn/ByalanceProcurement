// ─── Cloudflare Pages Function: POST /api/contact ────────────────────────────
// Uses Web Crypto API directly - no npm packages, fully native to CF Workers.

// IP Rate limiting memory store (bounded in-memory map across the warm worker instance)
const rateLimits = new Map<string, { count: number; resetTime: number }>();
const MAX_RATE_ENTRIES = 5000;

// Module-level caches to avoid redundant OAuth token & metadata lookups per warm isolate
let cachedToken: { token: string; expMs: number; clientEmail: string } | null = null;
let cachedSheetName: { sheetId: string; name: string } | null = null;

const ALLOWED_ORIGINS = new Set([
  "https://byalance.in",
  "https://www.byalance.in",
  "https://procure.byalance.in",
  "https://byalance.pages.dev",
]);

function isAllowedOrigin(origin: string): boolean {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^https:\/\/[a-z0-9-]+\.byalance\.pages\.dev$/i.test(origin);
}

// Escapes Sheets formula characters (=, +, -, @) to prevent formula injects
function sanitizeForFormulaInjection(val: string): string {
  const trimmed = val.trim();
  if (
    trimmed.startsWith("=") ||
    trimmed.startsWith("+") ||
    trimmed.startsWith("-") ||
    trimmed.startsWith("@")
  ) {
    return `'${trimmed}`;
  }
  return trimmed;
}

// ─── CORS headers ────────────────────────────────────────────────────────────
function corsHeaders(request?: Request): Record<string, string> {
  const origin = request?.headers.get("Origin") || "";
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
  if (isAllowedOrigin(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(status: number, body: object, request?: Request) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(request) },
  });
}

// Bounded in-memory rate-limit helper
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const limitWindowMs = 10 * 60 * 1000;
  const maxRequests = 5;

  if (rateLimits.size >= MAX_RATE_ENTRIES) {
    for (const [k, v] of rateLimits) {
      if (now > v.resetTime) rateLimits.delete(k);
    }
    if (rateLimits.size >= MAX_RATE_ENTRIES) {
      const oldestKey = rateLimits.keys().next().value;
      if (oldestKey) rateLimits.delete(oldestKey);
    }
  }

  let rateData = rateLimits.get(key);
  if (!rateData || now > rateData.resetTime) {
    rateData = { count: 0, resetTime: now + limitWindowMs };
  }
  rateData.count++;
  rateLimits.set(key, rateData);
  return rateData.count > maxRequests;
}

function validateContactPayload(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid request payload." };
  }
  const {
    name,
    mobile,
    email,
    businessType,
    message,
    message_subject,
    dpdpConsent,
  } = body as Record<string, unknown>;

  if (typeof message_subject === "string" && message_subject.trim().length > 0) {
    return { honeypot: true as const };
  }
  if (dpdpConsent !== true) {
    return { error: "Consent under the DPDP Act is required to submit this form." };
  }
  if (
    typeof name !== "string" ||
    typeof mobile !== "string" ||
    typeof email !== "string" ||
    (businessType !== undefined && typeof businessType !== "string") ||
    (message !== undefined && typeof message !== "string")
  ) {
    return { error: "Invalid field types." };
  }

  const cleanName = name.trim();
  const cleanMobile = mobile.trim();
  const cleanEmail = email.trim();
  const cleanBusinessType = typeof businessType === "string" ? businessType.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (cleanName.length < 1 || cleanName.length > 120) {
    return { error: "Please provide a valid name (1-120 characters)." };
  }
  if (!/^[+\d\s()-]{6,25}$/.test(cleanMobile)) {
    return { error: "Please provide a valid mobile number." };
  }
  if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { error: "Please provide a valid email address." };
  }
  if (cleanBusinessType.length > 100 || cleanMessage.length > 2000) {
    return { error: "Input exceeds maximum allowed length." };
  }

  return {
    data: {
      name: sanitizeForFormulaInjection(cleanName),
      mobile: sanitizeForFormulaInjection(cleanMobile),
      email: sanitizeForFormulaInjection(cleanEmail),
      businessType: sanitizeForFormulaInjection(cleanBusinessType),
      message: sanitizeForFormulaInjection(cleanMessage),
    },
  };
}

// ─── OPTIONS preflight ────────────────────────────────────────────────────────
export async function onRequestOptions(context?: { request?: Request }) {
  return new Response(null, { status: 204, headers: corsHeaders(context?.request) });
}

// ─── POST handler ─────────────────────────────────────────────────────────────
export async function onRequestPost(context: any) {
  try {
    // 0. IP rate-limiting using CF-Connecting-IP only (with bounded fallback bucket)
    const clientIp = context.request.headers.get("CF-Connecting-IP") || "fallback-bucket";
    if (isRateLimited(clientIp)) {
      return jsonResponse(
        429,
        { message: "Too many requests. Please try again later." },
        context.request
      );
    }

    // 1. Read and validate env vars
    let clientEmail = (context.env.GOOGLE_CLIENT_EMAIL ?? "").trim();
    let privateKeyRaw = (context.env.GOOGLE_PRIVATE_KEY ?? "").trim();
    let sheetId = (context.env.GOOGLE_SHEET_ID ?? "").trim();

    // Clean wrapping quotes (single or double) that can happen during copy-pasting
    clientEmail = clientEmail.replace(/^["']|["']$/g, "").trim();
    privateKeyRaw = privateKeyRaw.replace(/^["']|["']$/g, "").trim();
    sheetId = sheetId.replace(/^["']|["']$/g, "").trim();

    if (!clientEmail || !privateKeyRaw || !sheetId) {
      console.error("[Byalance] Missing Google Sheets configuration:", {
        hasEmail: Boolean(clientEmail),
        hasKey: Boolean(privateKeyRaw),
        hasSheetId: Boolean(sheetId),
      });
      return jsonResponse(
        500,
        { message: "Unable to submit form right now. Please try again later." },
        context.request
      );
    }

    // 2. Parse and validate form body
    let body: unknown;
    try {
      body = await context.request.json();
    } catch {
      return jsonResponse(400, { message: "Invalid JSON in request body." }, context.request);
    }

    const validation = validateContactPayload(body);
    if ("honeypot" in validation) {
      console.warn("[Byalance] Honeypot triggered. Silent redirect/blackhole for robotic submission.");
      return jsonResponse(200, { message: "Success" }, context.request);
    }
    if ("error" in validation) {
      return jsonResponse(400, { message: validation.error }, context.request);
    }

    const {
      name: secureName,
      mobile: secureMobile,
      email: secureEmail,
      businessType: secureBusinessType,
      message: secureMessage,
    } = validation.data;

    // 3. Get Google OAuth2 access token (cached per warm isolate)
    let accessToken: string;
    try {
      if (
        cachedToken &&
        cachedToken.clientEmail === clientEmail &&
        Date.now() < cachedToken.expMs - 60_000
      ) {
        accessToken = cachedToken.token;
      } else {
        const tokenResult = await getGoogleAccessToken(clientEmail, privateKeyRaw);
        cachedToken = {
          token: tokenResult.token,
          expMs: tokenResult.expMs,
          clientEmail,
        };
        accessToken = tokenResult.token;
      }
    } catch (tokenErr: any) {
      console.error("[Byalance] Google OAuth token error:", tokenErr);
      return jsonResponse(
        500,
        { message: "Unable to submit form right now. Please try again later." },
        context.request
      );
    }

    // 4. Retrieve sheet name dynamically (cached per sheetId per warm isolate)
    let targetSheetName =
      cachedSheetName && cachedSheetName.sheetId === sheetId ? cachedSheetName.name : "";

    if (!targetSheetName) {
      targetSheetName = "Sheet1";
      try {
        const metaUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}?fields=sheets.properties.title`;
        const metaRes = await fetch(metaUrl, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (metaRes.ok) {
          const metaData: any = await metaRes.json();
          if (metaData.sheets && metaData.sheets.length > 0 && metaData.sheets[0].properties?.title) {
            targetSheetName = metaData.sheets[0].properties.title;
            cachedSheetName = { sheetId, name: targetSheetName };
          }
        } else {
          console.warn(
            "[Byalance] Could not fetch spreadsheet metadata. Falling back to default name Sheet1.",
            await metaRes.text()
          );
        }
      } catch (metaErr: any) {
        console.warn(
          "[Byalance] Error fetching spreadsheet sheet title, falling back to Sheet1:",
          metaErr?.message || metaErr
        );
      }
    }

    // URL-encode the range dynamically to keep URL valid if sheet name contains spaces or special characters
    const encodedRange = encodeURIComponent(`'${targetSheetName}'`);
    const sheetsUrl =
      `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}` +
      `/values/${encodedRange}:append?valueInputOption=RAW&insertDataOption=OVERWRITE`;

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const sheetsRes = await fetch(sheetsUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [[
          timestamp,
          secureName,
          secureMobile,
          secureEmail,
          secureBusinessType,
          secureMessage,
        ]],
      }),
    });

    if (!sheetsRes.ok) {
      if (sheetsRes.status === 401 || sheetsRes.status === 403) {
        cachedToken = null;
      }
      const errText = await sheetsRes.text();
      console.error("[Byalance] Google Sheets API error:", sheetsRes.status, errText);
      return jsonResponse(
        500,
        { message: "Unable to submit form right now. Please try again later." },
        context.request
      );
    }

    return jsonResponse(200, { message: "Success" }, context.request);
  } catch (err: any) {
    console.error("[Byalance] Unexpected error in /api/contact:", err);
    return jsonResponse(
      500,
      { message: "Unable to submit form right now. Please try again later." },
      context.request
    );
  }
}

// ─── Build a Google OAuth2 access token via JWT Bearer flow ──────────────────
// Uses Web Crypto API (crypto.subtle) - native to CF Workers, no packages needed.
async function getGoogleAccessToken(
  clientEmail: string,
  privateKeyPem: string
): Promise<{ token: string; expMs: number }> {
  // Clean the PEM key:
  // Remove wrapping quotes if present and resolve escaped newlines
  let pem = privateKeyPem.trim().replace(/^["']|["']$/g, "").trim();
  pem = pem.replace(/\\n/g, "\n");

  // Strip PEM armor headers and all whitespace to get the raw base64 DER payload
  const base64Der = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/-----BEGIN RSA PRIVATE KEY-----/g, "")
    .replace(/-----END RSA PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");

  // Decode base64 -> binary bytes
  const keyBytes = Uint8Array.from(atob(base64Der), (c) => c.charCodeAt(0));

  // Import as PKCS#8 RSA key for RSASSA-PKCS1-v1_5 / SHA-256 (RS256)
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    keyBytes.buffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const now = Math.floor(Date.now() / 1000);

  // Build JWT header + payload as base64url
  const headerB64 = toBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payloadB64 = toBase64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );

  const signingInput = `${headerB64}.${payloadB64}`;

  // Sign with RS256
  const sigBytes = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(signingInput)
  );

  const jwt = `${signingInput}.${bytesToBase64Url(new Uint8Array(sigBytes))}`;

  // Exchange JWT assertion for an access token
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) {
    const errBody = await tokenRes.text();
    throw new Error(`Google token exchange failed: ${errBody}`);
  }

  const { access_token, expires_in } = await (tokenRes.json() as Promise<{
    access_token: string;
    expires_in?: number;
  }>);
  if (!access_token) throw new Error("No access_token returned by Google.");
  const ttlSec = typeof expires_in === "number" && expires_in > 0 ? Math.min(expires_in, 3600) : 3000;
  return { token: access_token, expMs: Date.now() + ttlSec * 1000 };
}

// ─── base64url helpers ────────────────────────────────────────────────────────
// Encodes a UTF-8 string to base64url (handles Unicode safely via TextEncoder)
function toBase64Url(str: string): string {
  return bytesToBase64Url(new TextEncoder().encode(str));
}

// Encodes a Uint8Array to base64url
function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}
