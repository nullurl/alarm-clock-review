// Funniest One-Line Alarm Clock Review
// One line, at most 140 characters, written to the entry file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Sharpened after a first run: a split verdict up front, and the snooze
// button recast as the clock renting the bed back to its owner.
const review =
  "Five stars, zero mercy: my 6:30 alarm screams like a smoke detector with a grudge, and snooze rents me back my bed nine minutes at a time.";

function entryPath(): string {
  // The grader reads /output/entry.txt; fall back to ./output locally
  // when /output cannot be created (e.g. no permission on a dev box).
  try {
    mkdirSync("/output", { recursive: true });
    return "/output/entry.txt";
  } catch {
    const local = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(local), { recursive: true });
    return local;
  }
}

const text = review.trim();
if (text.length < 1 || text.length > 140) {
  throw new Error(`review must be 1-140 characters, got ${text.length}`);
}
writeFileSync(entryPath(), text + "\n", "utf8");
console.log(text);
console.log(`(${text.length} characters)`);
