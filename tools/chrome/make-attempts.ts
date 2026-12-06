// Writes attempt WAVs for the browser cake proxy: a held-out (test split) real
// blow clip, chained the way a person blows, breathes in and blows again,
// after a lead-in of room for the tap, the permission and the 1 s calibration.
//
//   node tools/chrome/make-attempts.ts <out-dir> [n-clips]
import { mkdirSync, writeFileSync } from 'node:fs';
import { manifest, beds, load, BEDS, MIC_NOISE } from '../corpus/score.ts';
import { activeSpan, SR, scaleTo, bedOf, micNoise, addAt, writeWav16 } from '../corpus/audio.ts';

const [out, nArg] = process.argv.slice(2);
const N = Number(nArg ?? 6);
const LEAD_S = 3.0;
const INHALE_S = 1.1;
const LEN_S = 33;
mkdirSync(out, { recursive: true });

const all = manifest();
const pool = beds(all, 'test');
const blows = all
  .filter((c) => c.split === 'test' && (c.category === 'blow_close' || c.category === 'blow_far'))
  .filter((c) => {
    const x = load(c.file);
    const [a, z] = activeSpan(x, 20);
    return (z - a) / SR >= 1;
  });
// Spread the pick across sources rather than taking the first few of one.
const picked = blows.filter((_, i) => i % Math.max(1, Math.floor(blows.length / N)) === 0).slice(0, N);
const conds = [
  { level: -16, bed: 'quiet' as const },
  { level: -28, bed: 'quiet' as const },
  { level: -16, bed: 'loud' as const },
];
const index: { file: string; clip: string; level: number; bed: string; leadS: number; blowS: number; inhaleS: number }[] = [];
let k = 0;
for (const clip of picked) {
  const ev = load(clip.file);
  for (const c of conds) {
    k++;
    const len = Math.round(LEN_S * SR);
    const b = pool[c.bed][k % pool[c.bed].length];
    const x = bedOf(b, len, BEDS[c.bed], (k * 7919) % b.length);
    const n = micNoise(len, MIC_NOISE, k);
    for (let i = 0; i < len; i++) x[i] += n[i];
    const blow = scaleTo(ev, c.level);
    for (let at = Math.round(LEAD_S * SR); at + blow.length < len; at += blow.length + Math.round(INHALE_S * SR)) addAt(x, blow, at);
    const file = `${out}/${clip.id}_${c.level}_${c.bed}.wav`;
    writeWav16(file, x);
    index.push({ file, clip: clip.id, level: c.level, bed: c.bed, leadS: LEAD_S, blowS: blow.length / SR, inhaleS: INHALE_S });
  }
}
writeFileSync(`${out}/index.json`, JSON.stringify(index, null, 1));
console.log(`${index.length} attempts from ${picked.length} clips: ${picked.map((c) => c.id).join(', ')}`);
