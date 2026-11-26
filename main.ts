import { writeFileSync, mkdirSync } from "node:fs";

// Exactly one emoji and nothing else (max 8 chars).
const line = "🫠";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// One emoji. No caption. The smile does the work.
