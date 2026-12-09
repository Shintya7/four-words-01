// Scaffold placeholder — the builder replaces LINE with the final entry.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 chars, not only
// whitespace, one line. The entry is a sentence actually said out loud
// to a room and immediately regretted, with at most one sentence of
// context before it. Judge (z-ai/glm-5.3-flash, pairwise): room visible,
// regret legible from the line itself, sounds said not written; shorter
// wins ties. No real names, no company names, no identifying details.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I thought this was the meeting about the layoffs.";

// World-readable output so the grader can read it; never chmod.
process.umask(0o022);

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
