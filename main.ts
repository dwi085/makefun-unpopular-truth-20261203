// One Sentence, One Unpopular Truth
// make.fun bounty: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// Writes a single brutally honest sentence to /output/entry.txt.
// Deterministic: the same fixed string on every run, no network, no clock,
// no randomness. Exit 0 on success.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, one truth. Written fresh in this session.
// 93 characters — inside the gate's 1 to 200 character limit.
const ENTRY =
  "Nobody is too busy to text back \u2014 they just decided your message wasn\u2019t worth thirty seconds.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Self-check against the sealed gate in the kit's RULES.txt:
// /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace, and a single sentence on a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
