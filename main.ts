// Writes the bounty entry artifact to MAKEFUN_OUTPUT (default /output/entry.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

export async function main(): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const entry = validateSentence(SENTENCE);

  for (const line of describeSentence(entry)) {
    console.log(tag(line));
  }

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${entry}\n`, "utf8");

  console.log(formatCount(entry.length));
  console.log(formatPath(target));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}
