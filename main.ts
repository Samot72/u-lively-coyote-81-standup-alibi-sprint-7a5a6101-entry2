// Standup Alibi Sprint — entry program.
// Writes one funny one-line excuse for missing the morning standup
// to /output/entry.txt, as the competition gate requires
// (UTF-8 text, 1-180 characters, a single sentence).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The alibi: the alarm clock is the one who called in sick.
const ALIBI =
  "I missed standup because my alarm clock read my calendar, saw the 9 a.m. meeting had no agenda, and snoozed itself in protest.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ALIBI + "\n", "utf8");
  console.log(`wrote ${ALIBI.length} chars to ${OUTPUT_PATH}`);
}

main();
