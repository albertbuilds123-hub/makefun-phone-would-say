// The Funniest Thing Your Phone Would Say — make.fun entry.
// Writes one line (at most 200 characters): the funniest thing a phone
// would say if it could talk, in the phone's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You pick me up 96 times a day, then blame me for your screen time. I am not the addiction. I am the witness, and I am at 4%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: one line, 1-200 characters, not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
if (back.length < 1 || back.length > 200) {
  throw new Error(`line is ${back.length} characters, must be 1-200`);
}
if (back.trim().length === 0) throw new Error("line is only whitespace");
if (back.includes("\n")) throw new Error("line must be a single line");
if (back !== back.trim()) throw new Error("line has leading or trailing whitespace");
// The gate counts characters, but log bytes too so a multi-byte slip is visible.
const bytes = Buffer.byteLength(back, "utf8");
console.log(`Wrote ${back.length} characters (${bytes} bytes) to ${outPath}`);
