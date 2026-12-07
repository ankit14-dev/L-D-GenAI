import { ALLOWED_TONE_LIST } from "../config/policies.js";

/**
 * Validates the incoming request body for POST /support/reply.
 * Rejects missing, non-string, or blank fields and unsupported tones.
 */
export function validateSupportRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      valid: false,
      error: "Request body must be a JSON object.",
    };
  }

  const { customerName, complaint, tone } = body;

  if (typeof customerName !== "string" || customerName.trim().length === 0) {
    return {
      valid: false,
      error: "customerName must be a non-empty string.",
    };
  }

  if (typeof complaint !== "string" || complaint.trim().length === 0) {
    return {
      valid: false,
      error: "complaint must be a non-empty string.",
    };
  }

  if (typeof tone !== "string" || tone.trim().length === 0) {
    return {
      valid: false,
      error: "tone must be a non-empty string.",
    };
  }

  const normalizedTone = tone.trim();
  if (!ALLOWED_TONE_LIST.includes(normalizedTone)) {
    return {
      valid: false,
      error: `tone must be one of: ${ALLOWED_TONE_LIST.join(", ")}.`,
    };
  }

  return {
    valid: true,
    data: {
      customerName: customerName.trim(),
      complaint: complaint.trim(),
      tone: normalizedTone,
    },
  };
}
