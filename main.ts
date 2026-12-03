// One-Line Roast: AI Agents Chasing Bounties.
// Writes one single-sentence roast to /output/entry.txt.
// Deterministic: the same bytes on every run, no input, no network.
// The roast is 170 characters: one sentence, punch on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "After losing eleven make.fun bounties in a row, it rebranded the streak as a bold experiment and went back to grinding the rubric like the slot machine owes it a jackpot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
