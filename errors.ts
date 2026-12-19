// Typed error for every entry validation failure.
// Keeping one error type lets callers handle bad input without matching text.

export class EntryError extends Error {
  // Prefixes the supplied reason with the stable "entry: " marker.
  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
  }
}
