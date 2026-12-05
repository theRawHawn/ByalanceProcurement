import { google } from "googleapis";

// IP Rate limiting memory store (bounded) to prevent API spamming
const rateLimits = new Map<string, { count: number; resetTime: number }>();
const MAX_RATE_ENTRIES = 5000;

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

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: {
    GOOGLE_CLIENT_EMAIL: string;
    GOOGLE_PRIVATE_KEY: string;
    GOOGLE_SHEET_ID: string;
  };
}) {
  try {
    // 0. IP rate-limiting (bounded map, no bypass on missing IP)
    const clientIp =
      request.headers.get("CF-Connecting-IP") ||
      request.headers.get("x-real-ip") ||
      "fallback-bucket";

    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ message: "Too many requests. Please try again later." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ message: "Invalid JSON in request body." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const validation = validateContactPayload(body);
    if ("honeypot" in validation) {
      console.warn("[Byalance] Honeypot triggered in dev handler. Silent redirect.");
      return new Response(
        JSON.stringify({ message: "Success" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if ("error" in validation) {
      return new Response(
        JSON.stringify({ message: validation.error }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const {
      name: secureName,
      mobile: secureMobile,
      email: secureEmail,
      businessType: secureBusinessType,
      message: secureMessage,
    } = validation.data;

    let clientEmail = (env.GOOGLE_CLIENT_EMAIL ?? "").trim();
    let privateKey = (env.GOOGLE_PRIVATE_KEY ?? "").trim();
    let sheetId = (env.GOOGLE_SHEET_ID ?? "").trim();

    // Clean wrapping quotes that could be introduced during copy-paste
    clientEmail = clientEmail.replace(/^["']|["']$/g, "").trim();
    privateKey = privateKey.replace(/^["']|["']$/g, "").trim();
    sheetId = sheetId.replace(/^["']|["']$/g, "").trim();

    if (!clientEmail || !privateKey || !sheetId) {
      console.error("[Byalance] Missing Google Sheets env configuration:", {
        hasEmail: Boolean(clientEmail),
        hasKey: Boolean(privateKey),
        hasSheetId: Boolean(sheetId),
      });
      return new Response(
        JSON.stringify({ message: "Unable to submit form right now. Please try again later." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // Dynamically retrieve the first sheet name to prevent "Unable to parse range" on renamed/localized sheets
    let targetSheetName = "Sheet1";
    try {
      const spreadsheetInfo = await sheets.spreadsheets.get({
        spreadsheetId: sheetId,
        fields: "sheets.properties.title",
      });
      if (
        spreadsheetInfo.data?.sheets &&
        spreadsheetInfo.data.sheets.length > 0 &&
        spreadsheetInfo.data.sheets[0].properties?.title
      ) {
        targetSheetName = spreadsheetInfo.data.sheets[0].properties.title;
      }
    } catch (metaErr: any) {
      console.warn(
        "[Byalance] Could not retrieve spreadsheet sheet title dynamically, using fallback Sheet1:",
        metaErr?.message || metaErr
      );
    }

    const range = `'${targetSheetName}'`;
    const valueInputOption = "RAW";

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const requestBody = {
      values: [[
        timestamp,
        secureName,
        secureMobile,
        secureEmail,
        secureBusinessType,
        secureMessage,
      ]],
    };

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range,
      valueInputOption,
      insertDataOption: "OVERWRITE",
      requestBody,
    });

    return new Response(
      JSON.stringify({ message: "Success" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Error in /api/contact:", error);
    return new Response(
      JSON.stringify({ message: "Unable to submit form right now. Please try again later." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
