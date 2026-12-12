import { mkdirSync, writeFileSync } from "node:fs";

const tip = "Tip: Ignore laundry long enough and it evolves into a chair with sleeves.";

// Bounty gate: /output/entry.txt must be 1-160 UTF-8 characters,
// and the brief caps the tip at a single sentence of at most 25 words.
const wordCount = tip.trim().split(/\s+/).length;
if (tip.length < 1 || tip.length > 160) {
  throw new Error(`tip must be 1-160 characters, got ${tip.length}`);
}
if (wordCount > 25) {
  throw new Error(`tip must be at most 25 words, got ${wordCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
console.log(tip);
