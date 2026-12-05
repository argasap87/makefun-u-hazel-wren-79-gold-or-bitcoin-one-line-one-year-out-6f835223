import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Gold wins the museum, Bitcoin wins the year: fixed supply, instant settlement, and a generation that will never buy a bar.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
