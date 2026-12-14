// The Honest Excuse — one line for the boss, written to /output/entry.txt.
//
// The excuse is built from three beats: the accident (a deadline written on
// the whiteboard in permanent marker), the misdirected effort (a day spent
// scrubbing it off with hand sanitizer), and the confession that lands last
// (the deadline disappeared more completely than the work ever did).

import { mkdirSync, writeFileSync } from "node:fs";

const accident =
  "Sorry — I wrote your deadline on the whiteboard in permanent marker,";
const effort = "spent Thursday scrubbing it off with hand sanitizer,";
const confession =
  "and by Friday the deadline was gone, which was more than I could say for the work.";

const line = [accident, effort, confession].join(" ");

// Gate: UTF-8 text of 1 to 280 characters, not only whitespace, one line.
const characters = [...line].length;
if (characters < 1 || characters > 280) {
  throw new Error(`entry is ${characters} characters, outside 1-280`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
// No control characters either: the judge should read plain prose, and a
// stray escape sequence would only ever be a copy-paste accident.
if (/[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("entry contains a control character");
}
if (Buffer.from(line, "utf8").toString("utf8") !== line) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
