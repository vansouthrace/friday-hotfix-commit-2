import { mkdirSync, writeFileSync } from "node:fs";

const entry = "fix(payments): Friday's deploy is gone, checkout's back, I'm logging off";
const minLength = 1;
const maxLength = 100;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
if (entry !== entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single trimmed line with no newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
