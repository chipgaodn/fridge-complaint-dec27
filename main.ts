// The fridge's funniest one-line complaint about its owner: the nightly
// 2 a.m. stare into the light, followed by ordering noodles anyway,
// while the leftover rice sits there witnessing everything.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened: the rice gets the last word, and it is filing paperwork.
const line =
  "You open me at 2 a.m., stare like I'm a TV with one channel, then order noodles anyway — the leftover rice has seen things and is filing its own complaint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
