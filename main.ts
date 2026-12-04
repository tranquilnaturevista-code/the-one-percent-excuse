// The One Percent Excuse — one line from a laptop at 1% battery.
// Instead of dying quietly it announces a farewell tour: the same
// battery, three encores, no refunds. The joke lands because 1% is
// treated as a show, not a failure. This program writes that single
// line to entry.txt and nothing else — no trailing newline.
// Judged head-to-head, so the punchline sits in the last clause.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from two halves so the setup and the punchline
// stay readable on their own; joined with one space they form the entry.
const SETUP = "I'm not dying at 1%, I'm doing my farewell tour —";
const PUNCHLINE = "same battery, three encores, no refunds.";
const EXCUSE = `${SETUP} ${PUNCHLINE}`;

// The kit's gate for a one-line entry: 1-200 UTF-8 characters, exactly
// one line, and more than blank space.
function assertSingleLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters long, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain more than whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on one line");
  }
}

function main(): void {
  assertSingleLine(EXCUSE);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  // Read the file back and confirm it holds exactly the entry.
  const written = readFileSync(target, "utf8");
  if (written !== EXCUSE) {
    throw new Error("entry.txt does not match the excuse");
  }
  console.log(`wrote ${target} (${EXCUSE.length} characters)`);
}

main();
