import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hey, 3am inventory: mustard, batteries, one mystery jar, and me humming for attention. no dinner, no closure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
