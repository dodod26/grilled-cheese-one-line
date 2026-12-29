// One cookable sentence for the perfect grilled cheese, written to
// the grader's output file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: the draft's "cook low" was the vague part a stranger could
// burn; naming the dial (3/10), a thin mayo coat and cutting only after
// the rest makes the line cookable exactly as written. The trick that
// sticks is the lid: it steams the grated cheese molten before the
// crust can scorch.
const line =
  'Spread thin mayo on the outside of thick sourdough, pile in grated ' +
  'sharp cheddar and mozzarella, fry on low (3/10) under a lid 4 ' +
  'minutes a side, and rest 1 minute before cutting.';

if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} characters, outside 1-200`);
}
if (line.includes('\n')) throw new Error('entry must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`Wrote ${line.length}-character grilled cheese recipe.`);
