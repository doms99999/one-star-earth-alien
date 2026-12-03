// One-Star Earth: An Alien's Verdict
// Emits the entry review as a single line in entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The verdict: payment refused at the front desk, guest stranded in the lobby.
const line =
  "The front desk refused my galactic credit and demanded printed paper, in 180 incompatible kinds, none of which I carry, so I am writing this from the lobby. One star.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
