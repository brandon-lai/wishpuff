// Writes one-breath scenes for the dandelion on the real browser path: a
// held-out (test split) real breath after a lead-in of room for the tap, the
// permission and the 1 s calibration, then room until the seeds settle.
//   - Sustained close blows (active span >= 1 s), each at -16 (strong), -28
//     and -40 dBFS (soft) over the quiet room, and -16 over the loud room:
//     the registered D1-D4 conditions, and gain-scaled pairs of the same breath.
//   - Coswara deep and shallow breathing from the same person and phone, at
//     the recorded level: real soft and strong pairs nobody scaled.
//
//   node tools/chrome/make-seed-scenes.ts <out-dir> [max-blow-clips]
import { mkdirSync, writeFileSync } from 'node:fs';
import { manifest, beds, load, BEDS, MIC_NOISE } from '../corpus/score.ts';
import { activeSpan, SR, scaleTo, bedOf, micNoise, addAt, writeWav16 } from '../corpus/audio.ts';

const [out, nArg] = process.argv.slice(2);
const N = Number(nArg ?? 10);
const LEAD_S = 3.0;
const TAIL_S = 5.0;
mkdirSync(out, { recursive: true });

const all = manifest();
const pool = beds(all, 'test');
const sustained = all
  .filter((c) => c.split === 'test' && c.category === 'blow_close')
  .filter((c) => {
    const [a, z] = activeSpan(load(c.file), 20);
    return (z - a) / SR >= 1;
  });
const step = Math.max(1, Math.floor(sustained.length / N));
const blows = sustained.filter((_, i) => i % step === 0).slice(0, N);

const people = new Map<string, { deep?: (typeof all)[number]; shallow?: (typeof all)[number] }>();
for (const c of all.filter((c) => c.split === 'test' && (c.category === 'breath_deep' || c.category === 'breath_shallow'))) {
  const e = people.get(c.group) ?? {};
  if (c.category === 'breath_deep') e.deep = c;
  else e.shallow = c;
  people.set(c.group, e);
}
const pairs = [...people.entries()].filter(([, e]) => e.deep && e.shallow).slice(0, 6);

type Row = { file: string; clip: string; cat: string; level: number; bed: string; leadS: number; breathS: number; lenS: number; person?: string };
const index: Row[] = [];
let k = 0;
function scene(clip: (typeof all)[number], level: number, bed: 'quiet' | 'loud', person?: string) {
  k++;
  const raw = load(clip.file);
  const ev = level === 0 ? raw : scaleTo(raw, level);
  const len = Math.round((LEAD_S + ev.length / SR + TAIL_S) * SR);
  const b = pool[bed][k % pool[bed].length];
  const x = bedOf(b, len, BEDS[bed], (k * 7919) % b.length);
  const n = micNoise(len, MIC_NOISE, k);
  for (let i = 0; i < len; i++) x[i] += n[i];
  addAt(x, ev, Math.round(LEAD_S * SR));
  const file = `${out}/${clip.id}_${level || 'native'}_${bed}.wav`;
  writeWav16(file, x);
  index.push({ file, clip: clip.id, cat: clip.category, level, bed, leadS: LEAD_S, breathS: ev.length / SR, lenS: len / SR, person });
}
for (const c of blows) {
  scene(c, -16, 'quiet');
  scene(c, -28, 'quiet');
  scene(c, -40, 'quiet');
  scene(c, -16, 'loud');
}
for (const [person, e] of pairs) {
  scene(e.deep!, 0, 'quiet', person);
  scene(e.shallow!, 0, 'quiet', person);
}
writeFileSync(`${out}/index.json`, JSON.stringify(index, null, 1));
console.log(`${index.length} scenes: ${blows.length} blow clips (${blows.map((c) => c.id).join(', ')}), ${pairs.length} Coswara pairs`);
