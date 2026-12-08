// Funniest CAPTCHA One-Liner — make.fun entry.
// My angle: the CAPTCHA as a jaded ex, judging your hesitation against
// every bot it has known before you.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Select all the traffic lights. No, not that one. Interesting — you hesitated like a human, but so did the last three bots I dated.`;

// Local gate check before writing: the rules want a single line of
// 1-200 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The joke needs the test first and the ex's verdict second.
if (!LINE.startsWith("Select all") || !LINE.includes("bots I dated")) {
  throw new Error("CAPTCHA line lost its test or its verdict");
}
console.log("Voice check passed: instruction, hesitation, verdict.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: suspicion with a dating history, inside the 200-char gate.
