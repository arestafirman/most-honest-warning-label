// The Most Honest Warning Label for Humans — "The 40-Minute Shortcut"
//
// A warning label for the box a human being ships in. Two beats:
//   (1) setup — the human insists it knows a shortcut;
//   (2) punch — the proof, measured in minutes: it drove 40 minutes out
//       of its way in total silence rather than ask for directions.
// The punch is a literal, countable artefact (40 minutes, zero questions
// asked), which is what makes the label quotable instead of vague.
//
// The program writes exactly one line of plain text to /output/entry.txt
// and refuses to write anything that breaks the competition's gate:
// one line, 1–180 characters, at most 25 words, no trailing blank line.

import { mkdirSync, writeFileSync } from "node:fs";

// Beat 1 — the claim: total confidence, no evidence.
const SETUP = "WARNING: Insists it knows a shortcut,";

// Beat 2 — the measured consequence: 40 minutes lost, in silence,
// rather than one question asked.
const PUNCH =
  "then drives 40 minutes out of its way in total silence rather than ask for directions.";

const ENTRY = `${SETUP} ${PUNCH}`;

// Gate limits from RULES.txt: the sealed scorer accepts UTF-8 text of
// 1–180 characters; the brief caps the label at 25 words, one line.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function validateEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ${MAX_WORDS} limit`);
  }
  if (!text.startsWith("WARNING:")) {
    throw new Error("entry must read as a warning label");
  }
  // The punch must keep its measured artefact: without "40 minutes" the
  // second beat collapses into a vague complaint, so refuse to ship it.
  if (!text.includes("40 minutes")) {
    throw new Error("entry lost its punch: the 40-minute detour is missing");
  }
  if (!text.endsWith("directions.")) {
    throw new Error("entry must end on the punch line");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.error(
  `wrote ${ENTRY.length} chars / ${wordCount(ENTRY)} words / 1 line to /output/entry.txt`,
);
