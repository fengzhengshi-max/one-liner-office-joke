// One-Line Office Joke Laugh-Off — deterministic entrypoint.
//
// The program writes exactly one office joke, a single line of at most
// 200 characters, to /output/entry.txt. No input, no randomness, no
// network: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: an AI meeting summary that is honest to a fault — and bills
// the nothing it decided as a slide deck.
const JOKE =
  "I asked AI to summarize the meeting; it wrote: 'Nothing was decided, again — but louder, and now in a slide deck.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
