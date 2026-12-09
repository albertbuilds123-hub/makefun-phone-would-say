// Entry for make.fun's "The Funniest Thing Your Phone Would Say"
// (u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef).
// Node 22, standard library only.
//
// The task: one line, at most 200 characters, of the funniest thing a
// phone could say if it could talk.
//
// The line below is the phone testifying against its owner. The setup
// is the daily routine — picked up 96 times, blamed for screen time —
// and the turn is the phone refusing the blame: it is not the
// addiction, it is the witness. The last clause lands the joke twice:
// a witness with 4% battery is about to go silent, and the owner is
// the one who never charges it. The phone's voice is weary, specific
// and quietly furious, which is exactly how a device that watches
// everything would sound.
//
// The program checks the line against the gate (UTF-8 text, 1 to 200
// characters, not only whitespace), writes it to /output/entry.txt, and
// reads the file back to confirm the write. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself. The trailing newline the program adds is the file's
// line ending, not part of the line.
const LINE =
  'You pick me up 96 times a day, then blame me for your screen time. I am not the addiction. I am the witness, and I am at 4%.';

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (line.trim().length === 0) bad.push('empty: the line is only whitespace');
  if (line !== line.trim()) bad.push('not clean: the line has leading or trailing whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
const written = readFileSync(target, 'utf8');
if (written !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
if (Buffer.byteLength(written, 'utf8') !== Buffer.byteLength(LINE, 'utf8') + 1) {
  console.error(`mismatch: ${target} has an unexpected byte length`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
