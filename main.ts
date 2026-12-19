// The cat's one-line resignation letter, at most 25 words, left on the
// kitchen counter. The 6 a.m. yowling was unpaid overtime all along.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I resign: the 6 a.m. yowling was unpaid overtime, the litter box was never in my contract, and the dog got promoted.';

const words = line.replace(/[:.,!?]/g, ' ').split(/\s+/).filter(Boolean);
if (line.includes('\n')) throw new Error('the resignation must be one line');
if (words.length > 25) throw new Error(`the resignation rambled: ${words.length} words, gate is 25`);
if (line.length > 200) throw new Error(`the resignation is ${line.length} characters, gate is 200`);
if (!/resign|yowling|litter/i.test(line)) throw new Error('the cat forgot to resign');
if (line !== line.trim()) throw new Error('the cat left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the cat stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the cat never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`cat resignation handed in (${words.length}/25 words, ${line.length}/200 characters):`);
console.log(line);
