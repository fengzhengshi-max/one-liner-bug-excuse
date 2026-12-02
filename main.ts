// One-liner entry program for make.fun.
// Node 22, no dependencies, no network, deterministic output.
// Writes the contest entry text verbatim to /output/entry.txt.
// Contest limit is 120 characters; this entry is 117, so it fits as-is.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "It worked on my machine — the bug only exists in production, staging, QA, and every environment that isn't my laptop.";

// The entry is written exactly as given, with no added trailing newline,
// so the file content matches the submitted text character for character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
