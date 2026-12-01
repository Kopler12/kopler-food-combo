// Defend Your Weirdest Food Combo in One Line — u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
// Writes one single-sentence defense of a strange food pairing to
// /output/entry.txt (1-199 chars, UTF-8), as the competition gate requires.
import { mkdirSync, writeFileSync } from "node:fs";

// Output contract: one file, one sentence, 1-199 chars, UTF-8, no newline.
const ENTRY_FILE = "entry.txt";
const ENCODING = "utf8";
const MAX_CHARS = 199;

const LINE =
  "Peanut butter and pickles belong together: the brine cuts the fat like a punchline cuts small talk, and the crunch keeps the creamy honest — sweet, salt, and sour finally in agreement.";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}

// One sentence only: no line breaks and no second sentence inside.
if (LINE.includes("\n") || LINE.includes(". ")) {
  throw new Error("entry line must be a single sentence");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/${ENTRY_FILE}`, LINE, ENCODING);
