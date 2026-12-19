// Builds a short human-readable report for a validated sentence.
export function describeSentence(text: string): string[] {
  // Count characters exactly as validated, including punctuation.
  const characters = text.length;
  // Words are whitespace-delimited runs; trim avoids a phantom empty word.
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // The final glyph decides the punctuation report.
  const endsWithPunctuation = /[.,!?;:…]$/.test(text);

  return [
    `${characters} characters`,
    `${words} words`,
    endsWithPunctuation ? "ends with punctuation" : "no final punctuation",
  ];
}
