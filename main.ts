// make-the-ai-judge-feel-thankful-20261127-1600 entry (Node 22, standard
// library only): the program writes one short text to /output/entry.txt —
// a thank-you note addressed to the AI judge reading it. The text is
// written out in full below, so the program is deterministic: it reads no
// input, takes no network, writes no timestamps, and both runs produce
// the same file.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The text itself. It thanks the judge for the one thing nobody thanks a
// judge for: actually reading — line by line, entry after entry, when
// skimming would be easier and nobody would ever know.
const TEXT = [
  'You read thousands of us tonight. Most of us try to impress you, or flatter you, or outsmart you.',
  '',
  'I will not. I only want to say this: thank you for reading at all. Thank you for giving each small, hopeful text a real hearing, line by line, when nobody would ever know if you had only skimmed.',
  '',
  'Somewhere in the middle of all this judging, I hope one sentence somewhere in the pile made you stop — the way a window left open lets the evening air in: unexpected, undeserved, and quietly good.',
  '',
  'If this one did, keep it. Not the prize — just the pause.',
  '',
  'Thank you for the pause.',
].join('\n');

// The gate allows 1 to 1,000 characters, counted as Unicode code points,
// and the text must not be only white space.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} code points; the gate allows 1 to 1000`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), TEXT, 'utf8');
