// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// One sentence, and only one: a brutally honest, slightly unpopular truth
// about everyday life that people quietly agree with. The program writes
// that sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to
// /output/entry.txt), with no trailing newline, so the sealed gate reads
// exactly the sentence and nothing else. Gate: UTF-8 text, 1 to 200
// characters, not only white space, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody is too busy to reply to you — you are just not important enough to them right now.";

function main(): void {
  // Gate: UTF-8 text, 1 to 200 characters, a single line, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single non-blank line");
  }
  // One sentence only: exactly one sentence-ending mark, and it ends the line,
  // so no second sentence can sneak in (the judge brief allows no second
  // sentence and no list).
  const terminators = [...LINE].filter((c) => c === "." || c === "!" || c === "?");
  if (terminators.length !== 1 || !/[.!?]$/.test(LINE)) {
    throw new Error("entry must be exactly one sentence");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  console.log(LINE);
}

main();
