import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { onRequestPost } from "./api/contact";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Configure proxy trust explicitly and bound JSON body size
  app.set("trust proxy", process.env.TRUST_PROXY === "true" ? 1 : false);
  app.use(express.json({ limit: "16kb" }));

  // Safely handle oversized or malformed JSON bodies on API routes
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err?.type === "entity.too.large") {
      return res.status(413).json({ message: "Request payload too large." });
    }
    if (err instanceof SyntaxError && "body" in err) {
      return res.status(400).json({ message: "Invalid JSON in request body." });
    }
    return next(err);
  });

  // Contact API Route handled server-side to secure credentials
  app.post("/api/contact", async (req, res) => {
    try {
      const request = new Request("http://localhost/api/contact", {
        method: req.method,
        headers: {
          "content-type": "application/json",
          "x-real-ip": req.ip || req.socket.remoteAddress || "",
        },
        body: JSON.stringify(req.body ?? null),
      });

      const env = {
        GOOGLE_CLIENT_EMAIL: process.env.GOOGLE_CLIENT_EMAIL || "",
        GOOGLE_PRIVATE_KEY: process.env.GOOGLE_PRIVATE_KEY || "",
        GOOGLE_SHEET_ID: process.env.GOOGLE_SHEET_ID || "",
      };

      const response = await onRequestPost({ request, env });
      const responseData = await response.json();
      res.status(response.status).json(responseData);
    } catch (error: any) {
      console.error("Error in secure contact submission:", error);
      res.status(500).json({
        message: "Internal server error processing submission.",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    app.use((_req, res, next) => {
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
      next();
    });

    // 301 Redirect trailing slash to non-trailing slash (safe same-origin path only)
    app.use((req, res, next) => {
      if (req.path.length > 1 && req.path.endsWith("/")) {
        const query = req.url.slice(req.path.length);
        const collapsed = req.path.replace(/^\/+/, "/");
        const safePath = collapsed.length > 1 ? collapsed.slice(0, -1) : "/";
        return res.redirect(301, safePath + query);
      }
      next();
    });

    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
