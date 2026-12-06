// Phase 1 flame-rule checks on the cake's own rules (src/cake/sim.ts):
//  1. A short soft breath bends the flames and lets them recover.
//  2. Sing (or talk), then blow: no candle goes out during the voice, and
//     the blow that follows still works.
//   node tools/corpus/cake-rules.ts [--md out.md]
import { writeFileSync } from 'node:fs';
import { manifest, beds, load, BEDS, MIC_NOISE } from './score.ts';
import { activeSpan, SR, scaleTo, bedOf, micNoise, addAt } from './audio.ts';
import { run } from './run.ts';
import { CandleSim, layout } from '../../src/cake/sim.ts';

const args = process.argv.slice(2);
const mdOut = args.includes('--md') ? args[args.indexOf('--md') + 1] : undefined;
const all = manifest();
const test = all.filter((c) => c.split === 'test');
const pool = beds(all, 'test');
const out: string[] = ['# Cake flame rules (test split)', ''];

function scene(parts: { x: Float32Array; at: number }[], seconds: number, bed: 'quiet' | 'loud', seed: number): Float32Array {
  const len = Math.round(seconds * SR);
  const b = pool[bed][seed % pool[bed].length];
  const x = bedOf(b, len, BEDS[bed], (seed * 7919) % b.length);
  const n = micNoise(len, MIC_NOISE, seed);
  for (let i = 0; i < len; i++) x[i] += n[i];
  for (const p of parts) addAt(x, p.x.subarray(0, Math.min(p.x.length, len - Math.round(p.at * SR))), Math.round(p.at * SR));
  return x;
}

// 1. Short soft breaths: 0.5 s from the loudest part of each real blow and
// deep-breath clip at -28 dBFS, once, on an 8-candle cake. (At -40 dBFS a
// half-second breath is mostly below detection, so it bends nothing.)
out.push('## 1. A short soft breath bends the flames and lets them recover', '');
out.push('| Clip | Category | Peak lean (felt) | Candles out | Meter 2 s later |', '|---|---|---|---|---|');
let bentNoOut = 0, soft = 0, recovered = 0, heard = 0;
for (const c of test.filter((c) => c.category === 'blow_close' || c.category === 'blow_far' || c.category === 'breath_deep')) {
  const ev = load(c.file);
  const [a] = activeSpan(ev, 6);
  const puff = scaleTo(ev.subarray(a, a + Math.round(0.5 * SR)), -28);
  const r = run(scene([{ x: puff, at: 1.5 }], 6, 'quiet', soft + 3));
  const sim = new CandleSim(layout(8, 'year'), 8);
  let prev = r.frames[0]?.t ?? 0, peak = 0;
  for (const f of r.frames) { sim.step(f.wind, f.t - prev); prev = f.t; for (const k of sim.candles) peak = Math.max(peak, k.felt); }
  const outN = sim.candles.length - sim.lit;
  const meter = Math.max(...sim.candles.map((k) => k.meter));
  soft++;
  if (peak > 0.05) heard++;
  if (peak > 0.05 && outN === 0) bentNoOut++;
  if (meter === 0) recovered++;
  out.push(`| ${c.id} | ${c.category} | ${peak.toFixed(2)} | ${outN} | ${meter.toFixed(3)} |`);
}
out.push('', `A puff the detector heard (peak lean > 0.05): ${heard}. Of those, ${bentNoOut} bent the flames without putting one out; ${recovered}/${soft} meters drained back to zero within 2 s. the flames`, '');

// 2. Sing or talk, then blow. Voice at -22 dBFS (someone singing at arm's
// length), then 1 s later a real blow at -16 dBFS.
out.push('## 2. Sing, then blow', '');
out.push('| Voice clip | Category | Room | Candles out during voice | Voice onsets | All out after the blow (s after it starts) | Control: same blow, no voice |', '|---|---|---|---|---|---|---|');
const blows = test.filter((c) => c.category === 'blow_close');
const voices = test.filter((c) => c.category === 'singing' || c.category === 'speech').slice(0, 30);
let clean = 0, worked = 0, n = 0, ctrlOk = 0;
for (const [i, v] of voices.entries()) {
  const vx = load(v.file);
  const [va, vz] = activeSpan(vx, 30);
  const voice = scaleTo(vx.subarray(va, Math.min(vz, va + Math.round(12 * SR))), -22);
  const one = scaleTo(load(blows[i % blows.length].file), -16);
  // A person blows, breathes in and blows again: chain the clip for 12 s.
  const bl = new Float32Array(12 * SR);
  for (let at = 0; at < bl.length; at += one.length + Math.round(1.1 * SR)) bl.set(one.subarray(0, Math.min(one.length, bl.length - at)), at);
  const vEnd = 1.5 + voice.length / SR;
  const blowAt = vEnd + 1;
  for (const bed of ['quiet', 'loud'] as const) {
    const r = run(scene([{ x: voice, at: 1.5 }, { x: bl, at: blowAt }], blowAt + 12, bed, i + 11));
    const sim = new CandleSim(layout(8, 'year'), i);
    let prev = r.frames[0]?.t ?? 0, outVoice = 0, done: number | null = null, onsetsVoice = 0;
    for (const f of r.frames) {
      sim.step(f.wind, f.t - prev); prev = f.t;
      if (f.t < blowAt - 0.5) { outVoice = sim.candles.length - sim.lit; if (f.onset) onsetsVoice++; }
      if (done === null && sim.lit === 0) done = f.t - blowAt;
    }
    n++;
    if (outVoice === 0) clean++;
    if (done !== null && done <= 15) worked++;
    const rc = run(scene([{ x: bl, at: 1.5 }], 13.5, bed, i + 11));
    const cs = new CandleSim(layout(8, 'year'), i);
    let pc = rc.frames[0]?.t ?? 0, ctrl: number | null = null;
    for (const f of rc.frames) { cs.step(f.wind, f.t - pc); pc = f.t; if (ctrl === null && cs.lit === 0) ctrl = f.t - 1.5; }
    if (ctrl !== null) ctrlOk++;
    out.push(`| ${v.id} | ${v.category} | ${bed} | ${outVoice} | ${onsetsVoice} | ${done === null ? 'no' : done.toFixed(1)} | ${ctrl === null ? 'no' : ctrl.toFixed(1)} |`);
  }
}
out.push('', `Voice put no candle out in ${clean}/${n} runs; the blow that followed finished the cake within 12 s in ${worked}/${n} (the same blow with no voice before it: ${ctrlOk}/${n}).`, '');
const md = out.join('\n') + '\n';
if (mdOut) writeFileSync(mdOut, md);
console.log(md);
