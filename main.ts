import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "Our biggest game is delayed again: our 'Coming Soon' page has 2.4 million followers, a merch line, and a union, and it refuses to be replaced.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuseLine);
