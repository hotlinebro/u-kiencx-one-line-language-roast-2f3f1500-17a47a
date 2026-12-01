// One-Line Language Roast — fresh entry for make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500.
// Writes a single roast line to /output/entry.txt and self-checks it
// against the gate in RULES.txt: UTF-8 text, 1-160 characters, one
// line, not whitespace-only. Everything the entry runs is in this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "JavaScript is the only language where '5' + 3 is '53', '5' - 3 is 2, and both answers shipped to production without a single test complaining.";

const OUT = "/output/entry.txt";

function selfCheck(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 160) {
    problems.push(`length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry spans more than one line");
  }
  return problems;
}

const problems = selfCheck(ENTRY);
if (problems.length > 0) {
  console.error(`entry failed self-check: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, ENTRY + "\n", "utf8");

// Read-back check: verify what actually landed on disk, not just the
// string in memory — the gate scores the file, so the file is checked.
const onDisk = readFileSync(OUT, "utf8");
const diskProblems = selfCheck(onDisk.replace(/\n$/, ""));
if (onDisk !== ENTRY + "\n" || diskProblems.length > 0) {
  console.error(
    `read-back failed: ${diskProblems.join("; ") || "file differs from entry"}`,
  );
  process.exit(1);
}
console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
