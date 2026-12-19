// Writes the bounty entry artifact to MAKEFUN_OUTPUT (default /output/entry.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export const MAX_CHARS = 199;

// Accepts one non-empty line of at most 199 characters.
export function validate(text: string): string {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must be a non-empty string");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, max ${MAX_CHARS}`);
  }
  return text;
}

export async function publish(outputPath: string, text: string): Promise<number> {
  const entry = validate(text);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${entry}\n`, "utf8");
  return entry.length;
}

export async function main(): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const length = await publish(target, sentence);
  console.log(length);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}
