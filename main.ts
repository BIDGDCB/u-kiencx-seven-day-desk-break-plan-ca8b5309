// Seven-Day Desk-Break Plan.
// One routine a day for office workers, five minutes or less, no
// equipment: stretches, eye rest, posture work and a breathing reset,
// each day named with exact moves, holds and the time to do it.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Seven-Day Desk-Break Plan — 5 minutes a day, no equipment, at your desk.

Mon 10:00 — Neck & shoulders: chin tucks x10, slow neck rolls 30s each way, shoulder rolls x10. Breathe in 4, out 6, x4.
Tue 11:00 — Eyes & jaw: look 20 ft away 20s, blink x20, unclench jaw, yawn wide x3. Palms over closed eyes 30s.
Wed 14:00 — Spine: seated twist each side 20s, cat-cow in chair x8, reach arms up 10s. Stand, touch toes 20s.
Thu 15:00 — Wrists & hands: wrist circles x10 each way, finger spreads x10, prayer stretch 20s, shake hands out 20s.
Fri 10:30 — Posture reset: sit tall, squeeze shoulder blades 5s x8, wall angels x8, stand on tiptoes x10.
Sat 12:00 — Hips & legs: seated march x20, ankle circles x10 each way, stand, mini squats x10, calf stretch 20s a side.
Sun 16:00 — Full reset: 2 min slow breathing (in 4, hold 4, out 6), neck rolls, shoulder rolls, one long stretch up.`;

if ([...ENTRY].length > 1000) throw new Error('entry over 1000 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not have leading or trailing whitespace');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
// Read back and verify: the file must hold exactly what we wrote.
if (readFileSync(join(OUT, 'entry.txt'), 'utf8') !== ENTRY) throw new Error('entry.txt mismatch after write');
console.log(ENTRY);
