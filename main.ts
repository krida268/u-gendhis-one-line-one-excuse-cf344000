import { mkdirSync as delayMk, writeFileSync as delayWr } from "node:fs";
const delayOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const delayLine = "We have made the difficult decision to delay the game because our hero is named after an Italian pasta brand, and Legal has asked us to rename him, the game, and, if possible, the last six years.";
delayMk(delayOut, { recursive: true });
delayWr(`${delayOut}/entry.txt`, delayLine + "\n", "utf8");
