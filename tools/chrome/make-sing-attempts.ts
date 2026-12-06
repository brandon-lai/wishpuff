// Writes "sing, then blow" attempts for the browser cake proxy: people sing
// Happy Birthday (or talk) at the cake first, then blow. A held-out (test
// split) real song or speech clip plays after the lead-in, then a pause, then
// a held-out real blow, repeated the way a person blows, breathes in and
// blows again. cake-browser.mjs reads `leadS` as the start of the first blow.
//
//   node tools/chrome/make-sing-attempts.ts <out-dir>
import { mkdirSync, writeFileSync } from 'node:fs';
import { manifest, beds, load, BEDS, MIC_NOISE } from '../corpus/score.ts';
import { activeSpan, SR, scaleTo, bedOf, micNoise, addAt, writeWav16 } from '../corpus/audio.ts';

const [out] = process.argv.slice(2);
const LEAD_S = 3.0;
const GAP_S = 1.5;
const INHALE_S = 1.1;
const SONG_MAX_S = 16;
const BLOW_FOR_S = 22;
const BLOW_LEVEL = -28;
mkdirSync(out, { recursive: true });

const all = manifest();
const pool = beds(all, 'test');
const test = all.filter((c) => c.split === 'test');
const songs = test.filter((c) => c.category === 'singing' && /birthday/i.test(c.title));
const speech = test.filter((c) => c.category === 'speech' && c.synthetic !== 'yes').slice(0, 2);
const blow = test.find((c) => c.id === 'fs272018')!;
const blowX = scaleTo(load(blow.file), BLOW_LEVEL);
const [ba, bz] = activeSpan(blowX, 20);
console.log(`blow ${blow.id}: active ${((bz - ba) / SR).toFixed(2)} s`);

const index: { file: string; clip: string; pre: string; preLevel: number; preS: number; level: number; bed: string; leadS: number; blowS: number; inhaleS: number }[] = [];
let k = 0;
for (const [pre, level] of [...songs.flatMap((c) => [[c, -30], [c, -42]] as const), ...speech.map((c) => [c, -30] as const)]) {
  k++;
  let p = scaleTo(load(pre.file), level);
  if (p.length > SONG_MAX_S * SR) p = p.subarray(0, SONG_MAX_S * SR);
  const blowAt = LEAD_S + p.length / SR + GAP_S;
  const len = Math.round((blowAt + BLOW_FOR_S) * SR);
  const b = pool.quiet[k % pool.quiet.length];
  const x = bedOf(b, len, BEDS.quiet, (k * 7919) % b.length);
  const n = micNoise(len, MIC_NOISE, k);
  for (let i = 0; i < len; i++) x[i] += n[i];
  addAt(x, p, Math.round(LEAD_S * SR));
  for (let at = Math.round(blowAt * SR); at + blowX.length < len; at += blowX.length + Math.round(INHALE_S * SR)) addAt(x, blowX, at);
  const file = `${out}/${pre.category}-${pre.id}_${level}_then_${blow.id}.wav`;
  writeWav16(file, x);
  index.push({ file, clip: blow.id, pre: `${pre.category} ${pre.id}`, preLevel: level, preS: p.length / SR, level: BLOW_LEVEL, bed: 'quiet', leadS: blowAt, blowS: blowX.length / SR, inhaleS: INHALE_S });
}
writeFileSync(`${out}/index.json`, JSON.stringify(index, null, 1));
console.log(`${index.length} attempts: ${index.map((a) => `${a.pre} ${a.preLevel}`).join('; ')}`);
