import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "The song on repeat in my headphones the longest is the one I claim to hate, and now my brain hums it while I brush my teeth in perfect 4/4 time, foaming at the chorus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
