import express from "express";
import { validateSupportRequest } from "./utils/validation.js";

/**
 * Creates the Express application with injected reply generator for clean testing.
 */
export function createApp({ generateReply }) {
  if (typeof generateReply !== "function") {
    throw new Error("createApp requires a generateReply function.");
  }

  const app = express();
  app.use(express.json());

  app.use((err, _req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
    return next(err);
  });

  app.get("/health", (_req, res) => {
    return res.status(200).json({ status: "ok" });
  });

  app.post("/support/reply", async (req, res) => {
    const validation = validateSupportRequest(req.body);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    try {
      const reply = await generateReply(validation.data);
      const trimmedReply = typeof reply === "string" ? reply.trim() : "";

      if (!trimmedReply) {
        return res
          .status(502)
          .json({ error: "AI service returned an empty response." });
      }

      return res.status(200).json({ response: trimmedReply });
    } catch (error) {
      console.error("Failed to generate support reply:", error.message);
      return res
        .status(502)
        .json({ error: "Failed to generate support reply." });
    }
  });

  return app;
}
