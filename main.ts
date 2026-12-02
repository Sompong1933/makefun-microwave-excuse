// make.fun bounty: The Microwave's Best Excuse
// Writes the microwave's one-line excuse (at most 280 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is delivered deadpan, in the appliance's own voice: everything
// it was supposed to do, it did — the cold food is a lifestyle choice.
const LINE =
  "The plate turned. The light worked. The beep was on time. The food stayed cold because I believe in work-life balance.";

// The sealed scorer only accepts 1-280 characters of non-whitespace text.
if (LINE.trim().length === 0 || LINE.length > 280) {
  throw new Error(
    `Line must be 1-280 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to /output/entry.txt`);
console.log(LINE);
