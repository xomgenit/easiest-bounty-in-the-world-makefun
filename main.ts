import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "unsaid";
// Gate guards (competition.yaml): exactly one word, 1-280 chars, not only whitespace.
if (WORD.trim() === "") throw new Error("entry must not be only whitespace");
if (WORD.length < 1 || WORD.length > 280) throw new Error("entry must be 1-280 characters");
if (/\s/.test(WORD)) throw new Error("entry must be exactly one word");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
