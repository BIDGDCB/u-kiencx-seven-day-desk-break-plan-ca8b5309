// Seven-Day Desk-Break Plan — writes the plan to the entry file.
//
// The plan is a week of five-minute, no-equipment desk breaks. The output
// directory comes from MAKEFUN_OUTPUT_DIR and defaults to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// One element per output line; empty strings become the blank line after
// the title.
const lines: string[] = [
  "Seven-Day Desk-Break Plan — 5 minutes a day, no equipment, at your desk.",
  "",
  "Mon 10:00 — Neck & shoulders: chin tucks x10, slow neck rolls 30s each way, shoulder rolls x10. Breathe in 4, out 6, x4.",
  "Tue 11:00 — Eyes & jaw: look 20 ft away 20s, blink x20, unclench jaw, yawn wide x3. Palms over closed eyes 30s.",
  "Wed 14:00 — Spine: seated twist each side 20s, cat-cow in chair x8, reach arms up 10s. Stand, touch toes 20s.",
  "Thu 15:00 — Wrists & hands: wrist circles x10 each way, finger spreads x10, prayer stretch 20s, shake hands out 20s.",
  "Fri 10:30 — Posture reset: sit tall, squeeze shoulder blades 5s x8, wall angels x8, stand on tiptoes x10.",
  "Sat 12:00 — Hips & legs: seated march x20, ankle circles x10 each way, stand, mini squats x10, calf stretch 20s a side.",
  "Sun 16:00 — Full reset: 2 min slow breathing (in 4, hold 4, out 6), neck rolls, shoulder rolls, one long stretch up.",
];

const entry = lines.join("\n");

if (entry.length === 0) {
  throw new Error("entry text is empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(`entry text is ${entry.length} characters, over the ${MAX_CHARS} limit`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

// Read the file back and confirm it matches byte for byte.
const written = readFileSync(entryPath, "utf8");
if (written !== entry) {
  throw new Error("read-back check failed: file contents differ from entry text");
}

console.log(`Wrote ${entry.length} characters to ${entryPath}`);
