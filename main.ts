import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer only accepts 1-140 UTF-8 chars of non-blank text.
const entry =
  "Gold wins the museum, Bitcoin wins the year: fixed supply, instant settlement, and a generation that will never buy a bar.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
