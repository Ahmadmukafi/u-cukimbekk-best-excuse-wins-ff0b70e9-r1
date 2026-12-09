import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse, stated plainly: the deadline blinked first, so it moved.
const line =
  "The deadline and I had a staring contest; it blinked first, so technically it moved.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
