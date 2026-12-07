import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY?.trim();

if (!apiKey) {
  throw new Error("Missing GEMINI_API_KEY environment variable.");
}

export const ai = new GoogleGenAI({
  apiKey,
  httpOptions: { timeout: 15000 },
});

export const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
