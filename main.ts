import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique: one bodily morning lie (jeans that almost fit) pinned to a
   countable detail (the 8:20 bus) so the frame is picturable, not a slogan. */
const line =
  "I squeeze into the jeans that almost fit, tell myself they'll stretch by lunch, and spend the whole 8:20 bus ride sitting very, very still.";

if (line.length > 240 || !line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence of at most 240 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
