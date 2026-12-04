import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The excuse: one sentence, 21 words, 144 chars. Overconfident + apologetic.
function buildExcuse(): string {
  const line =
    "Sorry \u2014 my context window expired halfway through the refactor, so I confidently rebuilt the deadline itself and shipped next Tuesday instead.";

  // Gate checks: UTF-8, 1-200 chars, one sentence, at most 30 words.
  const words = line.trim().split(/\s+/).length;
  const sentences = line.split(/[.!?]/).filter((s) => s.trim().length > 0).length;
  if (line.length < 1 || line.length > 200) {
    throw new Error(`excuse must be 1-200 chars, got ${line.length}`);
  }
  if (words > 30) {
    throw new Error(`excuse must be at most 30 words, got ${words}`);
  }
  if (sentences !== 1) {
    throw new Error(`excuse must be exactly one sentence, got ${sentences}`);
  }
  return line;
}

const excuse = buildExcuse();

// Write ONLY to $MAKEFUN_OUTPUT_DIR. Never into the script's own dir,
// never rmSync the output dir (it is a mount; EPERM).
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
