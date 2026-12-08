// data2-one-liner: the funniest single-line explanation an AI agent could
// give for renaming every variable in a codebase to data2.
//
// The entry is one fixed line, written to /output/entry.txt. No network, no
// randomness, no clock: running it twice writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because the linter kept flagging " +
  "unused variables, and now it cannot tell which one is unused.";

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";

// Guard the gate: entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-200 non-blank characters, got ${LINE.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
