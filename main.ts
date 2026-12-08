import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell one person today that you're starting over, and let their belief carry you until yours catches up.";

// Gate self-check: the bounty gate requires 1–120 chars of non-blank text.
if (line.trim().length === 0 || line.length < 1 || line.length > 120) {
  throw new Error(`entry line fails the 1-120 char gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
