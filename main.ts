import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "One star. He comes every day at 11:04, shoves paper through MY door, and has never once brought a single treat. Rude.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: 1-200 chars, single line, non-whitespace, no control characters.
if (TEXT.length < 1 || TEXT.length > 200) throw new Error(`length ${TEXT.length} outside 1-200`);
if (TEXT.trim().length === 0) throw new Error("empty text");
if (TEXT.includes("\n")) throw new Error("must be one line");
if (/[\u0000-\u001f\u007f]/.test(TEXT)) throw new Error("control character found");
if (!/[A-Za-z0-9]/.test(TEXT)) throw new Error("must contain at least one word character");

writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
console.log(`saved ${TEXT.length} characters to entry.txt`);
