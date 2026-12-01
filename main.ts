// SPDX-License-Identifier: MIT
// One-Line Language Roast — make.fun bounty u-kiencx-one-line-language-roast-2f3f1500
//
// Writes a single roast line (<= 160 chars) to /output/entry.txt.
// The line is chosen for the judge brief in RULES.txt: language clear from
// the words alone, funny on first read, a fresh angle, true to the language
// people actually write, and tight — one sentence, punch in the last words.

import { mkdirSync, writeFileSync } from "node:fs";

// TypeScript adds types to JavaScript the way a seatbelt adds safety to a
// car with no brakes: the types vanish at runtime, and the runtime errors
// still hit at full speed. One sentence, language named twice, punch last.
const ROAST =
  "TypeScript adds types to JavaScript the way a seatbelt adds safety to a car with no brakes.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1–160 chars,
// not only whitespace, one line. Fail loudly instead of shipping an
// invalid entry that is never judged and takes no prize.
const chars = [...ROAST];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`roast is ${chars.length} chars, must be 1–160`);
}
if (!ROAST.trim() || ROAST.includes("\n")) {
  throw new Error("roast must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote ${chars.length} chars to /output/entry.txt`);
