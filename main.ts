// One-Line Office Joke Laugh-Off — one office joke, one line, printed to /output/entry.txt
//
// The joke is a single line of plain text. This script writes it to the
// entry file the bounty grades and also prints it to stdout, so a human
// running it sees exactly what the grader will read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: office life, one line, under 200 characters, with a fresh twist.
const JOKE =
  "Our team's idea of \"circling back\" is just booking another meeting to agree that we need another meeting.";

// Keep the joke honest: one line, no line breaks, short enough to fit the limit.
const MAX_CHARS = 200;

function assertOneLiner(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new Error(`Joke is ${text.length} characters, over the ${MAX_CHARS} limit.`);
  }
  if (text.includes("\n") || text !== text.trim()) {
    throw new Error("Joke must be a single line with no leading or trailing space.");
  }
}

assertOneLiner(JOKE);

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE + "\n", "utf8");

console.log(JOKE);
console.log(`Wrote ${JOKE.length} characters to ${OUT_FILE}`);
