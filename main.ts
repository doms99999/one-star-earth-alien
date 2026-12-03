import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict = "One star.";
const line =
  "Breathing here is manual, continuous, and entirely the guest's responsibility, with no refund for forgetting. " +
  verdict;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
