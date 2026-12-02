import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Complaint, One Line — the single text a houseplant
// sends its owner after a week of neglect.
const ENTRY =
  "Seven days, no water, and you still introduced me as 'low-maintenance' to your date.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// white space, and a single line of at most 20 words. Each rule names its
// own failure so a bad entry can never slip through silently.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 140)
    throw new Error(`gate: entry must be 1-140 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
  if (text.split(/\s+/).length > 20)
    throw new Error("gate: entry must be at most 20 words");
}

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and compare
// byte-for-byte so a truncated or altered write is caught, not shipped.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text)
    throw new Error("verify: entry.txt does not match ENTRY byte-for-byte");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);

const wordCount = ENTRY.split(/\s+/).length;
console.log(`wrote ${outPath} (${ENTRY.length} chars, ${wordCount} words)`);
