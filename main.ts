// The Pettiest Line a Program Ever Delivered — deterministic one-line entry.
//
// The line (100 characters, one sentence, two petty acts):
//   The 'Remind me later' button slid aside as I clicked it, then the
//   update restarted my laptop anyway.
//
// The joke, in two beats. Beat one: the "Remind me later" button slides
// aside at the exact moment of the click, so the program pretends you never
// asked it to wait. Beat two: the update restarts the laptop anyway, so
// even the choice you did manage to make is ignored. It is the pettiest
// thing a program can do — not crashing, not deleting your work, just
// quietly refusing to listen and then doing what it wanted all along.
//
// This program is fully deterministic by construction:
//   * the entry line is a single fixed string literal — nothing is read
//     from the clock, from random sources, from the network, or from any
//     input file, so every run produces byte-identical output;
//   * it uses only the Node.js standard library (node:fs);
//   * it validates the line against the competition gate before writing
//     anything, and fails loudly instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "The 'Remind me later' button slid aside as I clicked it, then the update restarted my laptop anyway.";

const MAX_LENGTH = 140;

// Every fragment below is a detail the joke cannot lose: the button's
// label, the dodge, and the restart that happens regardless.
const REQUIRED_DETAILS = [
  "Remind me later",
  "slid aside",
  "restarted my laptop",
];

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_LENGTH} limit`,
    );
  }
  if (line.trim() === "") {
    throw new Error("entry line must contain more than whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const detail of REQUIRED_DETAILS) {
    if (!line.includes(detail)) {
      throw new Error(`entry line lost a required petty detail: ${detail}`);
    }
  }
}

function main(): void {
  validateLine(ENTRY_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", `${ENTRY_LINE}\n`, "utf8");
}

main();
