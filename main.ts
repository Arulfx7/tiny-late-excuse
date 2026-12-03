import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Late Excuse: One Sentence, Judged
// https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// One sentence, the funniest excuse for walking into a meeting late.
// The program writes the excuse text to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 199 characters (the bounty cap).
// The line is deterministic: the same text on every run, no network,
// no randomness, no input files — the excuse is fixed in this file.

const ENTRY = `Sorry I'm late — I got stuck behind a funeral procession for a traffic cone, and it felt rude to overtake grief.`;

// Hard gates, checked here so a bad entry fails loudly instead of shipping:
// exactly one sentence (one terminal period, no other sentence enders),
// 1 to 199 characters, not only white space.
if (!(ENTRY.length >= 1 && ENTRY.length <= 199)) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-199 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
