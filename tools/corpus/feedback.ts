/**
 * Self-feedback test. Wishpuff's own sounds (src/audio/synth.ts, the same
 * samples the browser plays) are mixed back into the mic at realistic and
 * unrealistically loud levels, over the test split's quiet and loud rooms,
 * and the shipping detector must not hear a breath.
 *
 *   node tools/corpus/feedback.ts [--md docs/results/feedback.md]
 *
 * Three set-ups:
 *  1. scripted: room tone throughout, a whoosh every 1.2 s, a chime; plain,
 *     through the phone-like chain, and through a clipping small speaker
 *     (tanh drive, which folds energy down into the detector's band).
 *  2. loop: every breath onset or wind above 0.1 releases seeds, which plays
 *     a whoosh 80 ms later. Started by one real blow (test split) so there is
 *     a whoosh to begin with; passes if the onsets after the blow ends are
 *     zero, i.e. the loop doesn't sustain itself.
 *  3. with and without the detector's own duck (setAppSound).
 */
import { writeFileSync } from 'node:fs';
import { BreathDetector } from '../../src/detector/detector.ts';
import { Spectrum } from '../../src/detector/spectrum.ts';
import { chime, roomTone, whoosh } from '../../src/audio/synth.ts';
import { activeSpan, addAt, bedOf, gain, micNoise, phoneChain, scaleTo, SR } from './audio.ts';
import { beds, BEDS, load, manifest, MIC_NOISE } from './score.ts';
import { stepMeter, MIN_RESISTANCE } from '../../src/detector/meter.ts';

const all = manifest();
const pool = beds(all, 'test');
const FFT = 2048;
const hop = SR / 60;
const dt = 1000 / 60;
const LEN_S = 14;

const W = whoosh(SR);
const T = roomTone(SR);
const C = chime(SR);

function rmsDb(x: Float32Array): number {
  let s = 0;
  for (const v of x) s += v * v;
  return 10 * Math.log10(s / x.length + 1e-30);
}
// Whoosh levels are set by its RMS over the loud half of the sound.
const wPeakRms = (() => {
  const [a, z] = activeSpan(W, 6);
  return rmsDb(W.subarray(a, z));
})();
const scaleW = (dbfs: number) => gain(dbfs - wPeakRms);

function speaker(x: Float32Array, drive = 4): Float32Array {
  const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) y[i] = Math.tanh(x[i] * drive) / Math.tanh(drive);
  return y;
}

interface Out {
  name: string;
  onsets: number[];
  candle: boolean;
  peakWind: number;
}

function detect(x: Float32Array, duck: ((t: number) => number) | null, onFrame?: (t: number, wind: number, onset: boolean, i: number) => void): Out & { name: string } {
  const spec = new Spectrum(FFT, 0);
  const det = new BreathDetector(SR, FFT);
  const onsets: number[] = [];
  let meter = 0;
  let candle = false;
  let peak = 0;
  for (let end = hop; end <= x.length; end += hop) {
    const t = end / SR;
    if (duck) det.setAppSound(duck(t));
    const f = det.process(spec.frame(x, Math.round(end)), dt);
    if (f.onset) onsets.push(t);
    meter = stepMeter(meter, f.wind, 1, dt / 1000);
    if (meter >= MIN_RESISTANCE) candle = true;
    peak = Math.max(peak, f.wind);
    onFrame?.(t, f.wind, f.onset, Math.round(end));
  }
  return { name: '', onsets, candle, peakWind: peak };
}

function room(bed: 'quiet' | 'loud', idx: number): Float32Array {
  const len = LEN_S * SR;
  const b = pool[bed][idx % pool[bed].length];
  const x = bedOf(b, len, BEDS[bed], (idx * 7919) % b.length);
  const n = micNoise(len, MIC_NOISE, idx + 11);
  for (let i = 0; i < len; i++) x[i] += n[i];
  return x;
}

const rows: string[] = [];
const results: Out[] = [];
const log = (o: Out) => {
  results.push(o);
  rows.push(`| ${o.name} | ${o.onsets.length} | ${o.candle ? 'yes' : 'no'} | ${o.peakWind.toFixed(2)} |`);
};

// 1. Scripted: sound starts only after the 1 s calibration (calibration runs in silence).
for (const bed of ['quiet', 'loud'] as const) {
  for (const lvl of [-36, -24, -12]) {
    for (const path of ['plain', 'chain', 'speaker'] as const) {
      for (const useDuck of [false, true]) {
        for (let idx = 0; idx < 3; idx++) {
          const x = room(bed, idx);
          const app = new Float32Array(x.length);
          const g = scaleW(lvl);
          const tg = g * gain(-14);
          for (let i = Math.round(1.5 * SR); i < app.length; i++) app[i] += T[i % T.length] * tg;
          const times: number[] = [];
          for (let t = 2; t < LEN_S - 1; t += 1.2) {
            const s = W.map((v) => v * g);
            addAt(app, s, Math.round(t * SR));
            times.push(t);
          }
          addAt(app, C.map((v) => v * g * 0.6), Math.round(9 * SR));
          const a = path === 'speaker' ? speaker(app) : app;
          for (let i = 0; i < x.length; i++) x[i] += a[i];
          const y = path === 'chain' ? phoneChain(x) : x;
          const duck = useDuck ? (t: number) => (times.some((s) => t >= s && t <= s + W.length / SR) ? 1 : 0) : null;
          const o = detect(y, duck);
          o.name = `scripted ${bed} whoosh ${lvl} dBFS ${path}${useDuck ? ' +duck' : ''} #${idx}`;
          log(o);
        }
      }
    }
  }
}

// 2. Loop: a real blow starts it; every onset or wind > 0.1 releases seeds -> whoosh 80 ms later.
const blows = all.filter((c) => c.split === 'test' && c.category === 'blow_close');
const loopRows: string[] = [];
let loopFails = 0;
const control = new Map<string, number>();
for (const bed of ['quiet', 'loud'] as const) {
  for (const lvl of [-300, -24, -12]) {
    for (const useDuck of lvl === -300 ? [false] : [false, true]) {
      for (const [bi, clip] of blows.entries()) {
        const x = room(bed, bi);
        const blow = scaleTo(load(clip.file), -16);
        const at = Math.round(2 * SR);
        addAt(x, blow, at);
        const [, z] = activeSpan(blow, 20);
        const blowEnd = (at + z) / SR + 0.3;
        const g = scaleW(lvl);
        let lastWhoosh = -10;
        const playing: Array<[number, number]> = [];
        const duck = useDuck ? (t: number) => (playing.some(([s, e]) => t >= s && t <= e) ? 1 : 0) : null;
        const o = detect(x, duck, (t, wind, onset, i) => {
          // Seeds release while wind blows; the scene rate-limits whooshes to one per 0.5 s.
          if ((onset || wind > 0.1) && t - lastWhoosh > 0.5) {
            lastWhoosh = t;
            const start = i + Math.round(0.08 * SR);
            if (start < x.length) {
              addAt(x, W.map((v) => v * g), start);
              playing.push([start / SR, start / SR + W.length / SR]);
            }
          }
        });
        const after = o.onsets.filter((t) => t > blowEnd);
        const lastW = playing.length ? playing[playing.length - 1][1] : 0;
        if (lvl === -300) control.set(`${bed} ${clip.id}`, after.length);
        // A run loops if it has more late onsets than the same blow with no whoosh at all.
        const sustained = lvl !== -300 && after.length > (control.get(`${bed} ${clip.id}`) ?? 0);
        if (sustained) loopFails++;
        loopRows.push(`| loop ${bed} whoosh ${lvl === -300 ? 'off (control)' : lvl + ' dBFS'}${useDuck ? ' +duck' : ''} ${clip.id} | blow onsets ${o.onsets.filter((t) => t <= blowEnd).length} | onsets after blow ${after.length} | whooshes ${playing.length}, last ends ${(lastW - blowEnd).toFixed(1)} s after the blow | ${sustained ? 'LOOP' : 'ok'} |`);
      }
    }
  }
}

const bad = results.filter((r) => r.onsets.length || r.candle);
const summary = [
  `# Self-feedback test`,
  '',
  `Whoosh, room tone (14 dB under the whoosh) and chime from src/audio/synth.ts, high-passed at 2.4 kHz (24 dB/oct), mixed into the mic after the silent calibration. Test-split rooms. Level is the whoosh's RMS over its loud half; a strong blow in the corpus is -16 dBFS.`,
  '',
  `Scripted runs: ${results.length}; with any onset: ${bad.filter((r) => r.onsets.length).length}; with a candle out: ${bad.filter((r) => r.candle).length}.`,
  `Loop runs: ${loopRows.length}; self-sustaining: ${loopFails}.`,
  '',
  '| scripted run | onsets | candle out | peak wind |',
  '|---|---|---|---|',
  ...rows,
  '',
  '| loop run | blow | after | whooshes | verdict |',
  '|---|---|---|---|---|',
  ...loopRows,
].join('\n');
const mi = process.argv.indexOf('--md');
if (mi >= 0) writeFileSync(process.argv[mi + 1], summary);
console.log(summary.split('\n').slice(0, 6).join('\n'));
for (const b of bad.slice(0, 20)) console.log('  ', b.name, b.onsets.map((t) => t.toFixed(2)).join(','), b.candle ? 'CANDLE' : '');
for (const l of loopRows.filter((r) => r.includes('LOOP')).slice(0, 10)) console.log(l);
