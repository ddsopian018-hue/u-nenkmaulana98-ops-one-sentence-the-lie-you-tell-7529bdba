import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique: the dead-battery cartographer lie. One picturable frame only:
   a dying phone, a flooded junction, a shuttered noodle cart. The lie is
   spoken in the teller's own optimistic voice and the same sentence quietly
   disproves it with a small physical cost paid on screen. Countable anchors
   (4%, eleven minutes) keep it specific instead of a generic slogan, and no
   second joke competes with the shoes slowly filling. */
const line =
  "At 4% I tell myself I've basically memorized the map, then stand at the same flooded junction for eleven minutes pretending to admire a shuttered noodle cart while my shoes slowly fill.";

if (line.length > 240 || !line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence of at most 240 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
