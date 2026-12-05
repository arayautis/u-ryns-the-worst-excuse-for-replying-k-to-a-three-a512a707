import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny one-line excuse for replying "k" to a
// three-paragraph message. Specific (a named person, her age, a mundane
// object), vivid (a phone snatched mid-reply), and punchline-shaped
// (the thumb panics and sends "k").
const EXCUSE =
  "I wrote you a full reply, then my grandma Ruth, 74, snatched my phone to show off her new dentures, and my thumb panicked and hit send on 'k'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
