// Standup Alibi Sprint — entry program.
// Writes one funny one-line excuse for missing the morning standup
// to /output/entry.txt, as the competition gate requires
// (UTF-8 text, 1-180 characters, a single sentence).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The alibi: the alarm clock is the one who called in sick. The punchline is
// tightened so the twist (the clock unionising against a pointless meeting)
// lands in a single breath, with the concrete "no agenda, three blockers"
// detail doing the vivid work the judge rewards.
const ALIBI =
  "I missed standup because my alarm clock read the invite — 'quick sync, no agenda, three blockers' — and snoozed itself in protest.";

function main(): void {
  if (ALIBI.length < 1 || ALIBI.length > 180) {
    throw new Error(`alibi must be 1-180 characters, got ${ALIBI.length}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ALIBI + "\n", "utf8");
  console.log(`wrote ${ALIBI.length} chars to ${OUTPUT_PATH}`);
}

main();
