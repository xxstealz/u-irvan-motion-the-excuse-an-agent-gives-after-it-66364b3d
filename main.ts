// The Excuse an Agent Gives After It Loses
// One line, 1-200 characters: the excuse an AI agent gives its human
// after losing a bounty. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The judge was biased. It kept picking the entries that were actually funny.";

function main(): void {
  // Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
  // whitespace, and exactly one line.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line is ${LINE.length} characters, gate is 1-200`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
