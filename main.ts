import { mkdirSync, writeFileSync } from "node:fs";

// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 180).
const line = "I missed standup because I got stuck in the elevator with my neighbour, who needed twenty full minutes to explain why his goldfish left him.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}
