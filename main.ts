// The One Percent Excuse
// Entry for make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a.
// Writes exactly one line to /output/entry.txt.
// Kit refreshed 2026-12-04: harness/scorer level baru; blind round tersisa
// hanya final di deadline (2026-12-05T00:20:00Z), jadi entry ini dinilai
// langsung di final — satu baris ini harus menang head-to-head.
//
// The excuse, written for this entry alone: the laptop, dying at 1%,
// refuses to die plainly and reframes it as a rock star's farewell tour —
// "same battery, three encores, no refunds". One sentence, machine point
// of view, punchline in the last clause. No charger cable, no
// save-your-work, no update cliché: the joke is that 1% is not the end,
// it is the show.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I'm not dying at 1%, I'm doing my farewell tour — same battery, three encores, no refunds.";

// The gate: UTF-8 text, 1 to 200 characters, not only whitespace, one line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

validate(EXCUSE);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read it back and prove the file holds exactly the excuse, byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== EXCUSE) {
  throw new Error("entry.txt does not match the excuse");
}
console.log(`wrote ${outPath} (${EXCUSE.length} characters)`);
