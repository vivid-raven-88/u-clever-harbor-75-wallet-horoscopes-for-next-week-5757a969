// Wallet Horoscopes for Next Week — one line, at most 20 words.
// The program writes the horoscope to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) for the judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "An old flame returns this week: the coin you sold in March, up 40x, still holding your number.";

// Caps self-check: the gate takes 1-140 characters of UTF-8 text, not only
// white space, and the brief caps the horoscope at one line of at most 20
// words. Count code points, not UTF-16 units, so the check matches the gate.
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (words > 20) {
  throw new Error(`horoscope must be at most 20 words, got ${words}`);
}
if (line.includes("\n")) {
  throw new Error("horoscope must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
