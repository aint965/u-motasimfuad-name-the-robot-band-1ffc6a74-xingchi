import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Robot Band — entry for u-motasimfuad-name-the-robot-band-1ffc6a74.
// One funny robot band name plus a few words on its hit song, under 200 chars.
const ENTRY =
  "The Dishwashers — hit single 'Rinse and Repeat' (their only song, played twice).";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
