import { mkdirSync as ensureDirDelay, writeFileSync as writeEntryDelay } from "node:fs";
const excuseLineDelay = "Our biggest game is delayed because a speedrunner beat its 60-hour campaign in 11 minutes on camera, so we are adding the other 59 hours and 49 minutes.";
const outputDirDelay = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureDirDelay(outputDirDelay, { recursive: true });
writeEntryDelay(`${outputDirDelay}/entry.txt`, excuseLineDelay);
