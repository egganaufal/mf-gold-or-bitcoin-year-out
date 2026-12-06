// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// The entry is one line of plain text naming gold or Bitcoin as the better
// store of value a year from today, with the reason in the entrant's own
// words. The judge pairs lines and keeps the most convincing, weighing a
// concrete, economically literate reason, an angle of the entrant's own, and
// a line that faces the main risk in its own pick.
//
// The pick is Bitcoin, on supply: its issuance is capped by code, while a
// high gold price is itself the signal that summons more miners and more
// ounces. The risk is named in the same breath — in a liquidity crunch
// Bitcoin is the asset that falls first — so the reader sees the trade-off
// in one pass instead of a slogan.
//
// The program writes the line, and only the line, to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, or /output). No trailing newline:
// the gate counts every character, and the line is 134 of the 140 allowed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin: capped supply beats gold, whose miners dig more whenever price rises — risk is a liquidity crunch, where Bitcoin falls first.";

// The gate counts every character, so refuse loudly rather than hand in a
// line the judge would truncate: a silent over-long line fails the whole
// entry, while a crash here is caught by the local run before submit.
if (LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, over the 140-char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
