import { mkdirSync, writeFileSync } from "node:fs";

// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 180).
const MAX_LINE_LENGTH = 180;

const line = "I missed standup because I got stuck in the elevator with my neighbour, who needed twenty full minutes to explain why his goldfish left him.";

// Validate before writing: the kit rejects lines outside 1–180 chars,
// so fail loudly here instead of silently shipping a bad entry.
function validateLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (text.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry line is ${text.length} chars, over the ${MAX_LINE_LENGTH}-char gate`,
    );
  }
  if (text.endsWith("\n")) {
    throw new Error("entry line must not end with a newline");
  }
}

// Writes the validated line to every configured output dir.
// Unlike the old version, a total write failure now throws instead of
// being silently swallowed, so a broken run can never look successful.
function writeEntry(text: string): void {
  validateLine(text);
  let wrote = 0;
  const failures: string[] = [];
  for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
    if (!dir) continue;
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(dir + "/entry.txt", text);
      wrote++;
    } catch (err) {
      failures.push(`${dir}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  if (wrote === 0) {
    throw new Error(`could not write entry.txt anywhere: ${failures.join("; ")}`);
  }
}

writeEntry(line);
