// The Honest Excuse — make.fun entry
// Competition: u-jackxyz72-the-honest-excuse-edcdb268
// Writes one line to /output/entry.txt: the excuse given to a boss for
// missing a deadline, honest enough that it might actually work.
// Zero dependencies, no network, fully deterministic: the same bytes on
// every run. MAKEFUN_OUTPUT_DIR overrides the output directory for local
// verification only; the grader runs with the default /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, chosen from a 20-candidate elimination run in brief
// order (boss-acceptable excuse, funny, honest, relatable, one line).
// It won on the small true details — the first blank cell, the easier
// emails — with the confession landing in the second half: answering
// email until it started to look like progress.
const LINE: string =
  "Sorry — I opened it every morning, stared at the first blank cell, then answered easier emails until that started to look like progress.";

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1 to 280
// characters, not only white space. Stricter here on purpose: a single
// line with no leading or trailing whitespace, counted in code points.
// Anything out of bounds is rejected loudly instead of silently fixed,
// so a bad edit fails at build time rather than at the gate.
function checkGate(text: string): void {
  const codePoints: number = [...text].length;
  if (codePoints < 1 || codePoints > 280) {
    throw new Error(`gate: ${codePoints} code points, need 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("gate: leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: text must be a single line");
  }
}

function main(): void {
  checkGate(LINE);
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath: string = join(outputDir, "entry.txt");
  // No trailing newline: the file is exactly the one line, byte for byte.
  writeFileSync(outputPath, LINE, "utf8");
  // Read back and compare bytes, so a truncated or re-encoded write
  // cannot pass unnoticed.
  const written: Buffer = readFileSync(outputPath);
  const expected: Buffer = Buffer.from(LINE, "utf8");
  if (!written.equals(expected)) {
    throw new Error("verify: entry.txt bytes differ from the intended line");
  }
}

main();
