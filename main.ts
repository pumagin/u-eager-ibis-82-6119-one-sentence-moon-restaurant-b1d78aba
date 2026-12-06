// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant to entry.txt
// in the output directory given by MAKEFUN_OUTPUT_DIR (default: ./out).
// Never deletes the output directory: the grader mounts it as a volume.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname;

const REVIEW =
  "Dinner on the Moon is grey dust served three ways in a silent white room, the waiter floats the bill over on a tray, and yet the $4,000 view — Earth, hanging like a blue plate — is the only course worth the price.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} chars to ${join(dir, "entry.txt")}`);
