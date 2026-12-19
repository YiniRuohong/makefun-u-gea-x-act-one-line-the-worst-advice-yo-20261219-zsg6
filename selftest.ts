// Exercises validateSentence against five representative cases.
import { EntryError } from "./errors.ts";
import { MAX_CHARS, validateSentence } from "./validate.ts";
import { SENTENCE } from "./sentence.ts";

let failures = 0;

function fails(label: string, text: string): void {
  try {
    validateSentence(text);
    failures += 1;
    console.error(`not ok ${label}: expected EntryError`);
  } catch (error) {
    if (error instanceof EntryError) console.log(`ok ${label}`);
    else throw error;
  }
}

function passes(label: string, text: string): void {
  try {
    if (validateSentence(text) !== text) throw new Error("value changed");
    console.log(`ok ${label}`);
  } catch (error) {
    failures += 1;
    console.error(`not ok ${label}: ${(error as Error).message}`);
  }
}

fails("empty", "");
fails("too long", "a".repeat(MAX_CHARS + 1));
fails("trailing space", "trailing ");
passes("valid", SENTENCE);
passes("exact 199", "a".repeat(MAX_CHARS));

console.log(failures === 0 ? "PASS" : `FAIL (${failures})`);
if (failures > 0) process.exitCode = 1;
