import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseText =
  "Our biggest game is delayed again: our 'Coming Soon' page has 2.4 million followers, a merch line, and a union, and it refuses to be replaced.";

const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
writeFileSync(join(outFolder, "entry.txt"), excuseText);
