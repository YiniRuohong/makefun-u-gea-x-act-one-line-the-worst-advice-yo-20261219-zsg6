// Validation for the single-line entry.
import { EntryError } from "./errors.ts";

export const MAX_CHARS = 199;

// Returns the text unchanged, or throws EntryError for unusable input.
export function validateSentence(text: string): string {
  if (typeof text !== "string" || text.length === 0) {
    throw new EntryError("sentence must be a non-empty string");
  }
  if (text.length > MAX_CHARS) {
    throw new EntryError(
      `sentence is ${text.length} characters, max ${MAX_CHARS}`,
    );
  }
  if (/\s$/.test(text)) {
    throw new EntryError("sentence must not end with whitespace");
  }
  return text;
}
