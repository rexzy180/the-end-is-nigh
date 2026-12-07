// The End Is Nigh — make.fun bounty entry.
// Writes one doomsday prediction (151 characters) to /output/entry.txt.
// Gate: 1-200 characters. The joke: 2100 is divisible by 100 but not
// by 400, so it is not a leap year and 29 February 2100 never arrives —
// the date itself is the mechanism, not just a label on the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "The world ends on 29 February 2100: calendars skip the date, payroll can't find it, and humanity waits forever for a tomorrow that was never scheduled.";

const count = [...line].length; // Unicode code points, as the gate counts
if (count < 1 || count > 200 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
