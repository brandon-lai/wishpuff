/**
 * Tuning aid: per-category distributions of candidate features on the
 * TUNING split only (refuses any other split). Frames are counted only where
 * the low band is at least 14 dB over the floor (the "loud" check), since
 * that's where the other checks decide.
 *
 *   node tools/corpus/features.ts [--cats a,b] [--level strong|soft]
 */
import { BreathDetector } from '../../src/detector/detector.ts';
import { Spectrum } from '../../src/detector/spectrum.ts';
import { FFT as FFTr } from '../../src/detector/fft.ts';
import { SR } from './audio.ts';
import { beds, LEVELS, manifest, render, type Scene } from './score.ts';

const args = process.argv.slice(2);
const arg = (k: string) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : undefined;
};
if ((arg('--split') ?? 'tune') !== 'tune') throw new Error('features.ts only looks at the tuning split');
const cats = arg('--cats')?.split(',');
const all = manifest();
const clips = all.filter((c) => c.split === 'tune' && LEVELS[c.category] && (!cats || cats.includes(c.category)));
const pool = beds(all, 'tune');

const FFT = Number(process.env.WP_FFT ?? 2048);
const binHz = SR / FFT;
const LN = Math.LN10 / 10;
const pw = (d: number) => Math.exp(Math.max(d, -200) * LN);
function band(db: Float32Array, lo: number, hi: number): number {
  let s = 0;
  const a = Math.round(lo / binHz);
  const b = Math.round(hi / binHz);
  for (let i = a; i < b; i++) s += pw(db[i]);
  return 10 * Math.log10(s / (b - a) + 1e-30);
}
function flat(db: Float32Array, lo: number, hi: number, n: number): number {
  let f = 0;
  const a0 = Math.round(lo / binHz);
  const w = (Math.round(hi / binHz) - a0) / n;
  for (let k = 0; k < n; k++) {
    const a = Math.round(a0 + k * w);
    const b = Math.round(a0 + (k + 1) * w);
    let ls = 0;
    let s = 0;
    for (let i = a; i < b; i++) {
      ls += Math.max(db[i], -200) * LN;
      s += pw(db[i]);
    }
    f += Math.exp(ls / (b - a)) / (s / (b - a) + 1e-30);
  }
  return f / n;
}
/** Harmonicity: max normalised autocorrelation of the low-band power spectrum at lags 4..16 bins (94..375 Hz). */
function harm(db: Float32Array): number {
  const a = Math.round(80 / binHz);
  const b = Math.round(1500 / binHz);
  const v: number[] = [];
  for (let i = a; i < b; i++) v.push(Math.max(db[i], -140));
  const m = v.reduce((s, x) => s + x, 0) / v.length;
  const c = v.map((x) => x - m);
  const r0 = c.reduce((s, x) => s + x * x, 0) + 1e-9;
  let best = 0;
  for (let lag = 4; lag <= 16; lag++) {
    let r = 0;
    for (let i = 0; i + lag < c.length; i++) r += c[i] * c[i + lag];
    best = Math.max(best, r / r0);
  }
  return best;
}

/** Harmonic peak prominence: mean of the top three (bin minus median of its +-W neighbourhood), 120..1200 Hz. */
function prom(db: Float32Array): number {
  const a = Math.round(120 / binHz);
  const b = Math.round(1200 / binHz);
  const W = Math.max(3, Math.round(140 / binHz));
  const out: number[] = [];
  for (let i = a; i < b; i++) {
    if (!(db[i] >= db[i - 1] && db[i] >= db[i + 1])) continue;
    const nb: number[] = [];
    for (let j = i - W; j <= i + W; j++) nb.push(db[j]);
    nb.sort((x, y) => x - y);
    out.push(db[i] - nb[W]);
  }
  out.sort((x, y) => y - x);
  return out.length ? (out[0] + (out[1] ?? out[0]) + (out[2] ?? out[0])) / 3 : 0;
}

const cfft = new FFTr(FFT);
const cre = new Float64Array(FFT);
const cim = new Float64Array(FFT);
/** Cepstral peak prominence over pitch 70..500 Hz; spectrum above maxHz flattened to its mean. */
function cpp(db: Float32Array, maxHz: number): number {
  const N = FFT;
  const kMax = Math.min(N / 2, Math.round(maxHz / binHz));
  let peak = -Infinity;
  for (let k = 0; k < N / 2; k++) peak = Math.max(peak, db[k]);
  const L = new Float64Array(N / 2);
  let m = 0;
  for (let k = 0; k < kMax; k++) (L[k] = Math.max(db[k], peak - 90)), (m += L[k]);
  m /= kMax;
  for (let k = kMax; k < N / 2; k++) L[k] = m;
  for (let i = 0; i < N; i++) {
    const k = i < N / 2 ? i : N - i;
    const v = k < N / 2 ? L[k] : L[N / 2 - 1];
    cre[cfft.rev[i]] = v;
    cim[cfft.rev[i]] = 0;
  }
  cfft.run(cre, cim);
  const qa = Math.round(SR / 500);
  const qb = Math.round(SR / 70);
  // regression line over [qa, qb]
  let sx = 0, sy = 0, sxx = 0, sxy = 0, n = 0;
  for (let q = qa; q <= qb; q++) {
    const y = cre[q] / N;
    sx += q; sy += y; sxx += q * q; sxy += q * y; n++;
  }
  const b = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const a = (sy - b * sx) / n;
  let best = -Infinity;
  for (let q = qa; q <= qb; q++) best = Math.max(best, cre[q] / N - (a + b * q));
  return best;
}

type Row = Record<string, number>;
const byCat = new Map<string, Row[]>();
const clipFrac = new Map<string, number[]>();
let idx = 0;
for (const clip of clips) {
  const lv = arg('--level') === 'soft' ? LEVELS[clip.category].at(-1)! : LEVELS[clip.category][0];
  const sc: Scene = { clip, level: lv, bed: 'quiet', chain: false };
  const { x, ev } = render(sc, pool, idx++);
  const spec = new Spectrum(FFT, 0);
  const det = new BreathDetector(SR, FFT);
  const hop = SR / 60;
  const hist: number[] = [];
  const rows: Row[] = [];
  for (let end = hop; end <= x.length; end += hop) {
    const db = spec.frame(x, Math.round(end));
    const f = det.process(db, 1000 / 60);
    const t = end / SR;
    const lo = band(db, 80, 1000);
    hist.push(lo);
    if (hist.length > 12) hist.shift();
    if (f.state === 'calibrating' || t < ev[0] || t > ev[1]) continue;
    if (f.riseDb < 14) continue;
    if (process.env.PASSONLY && !f.breathFrame) continue;
    const mean = hist.reduce((s, v) => s + v, 0) / hist.length;
    const sd = Math.sqrt(hist.reduce((s, v) => s + (v - mean) ** 2, 0) / hist.length);
    rows.push({
      flat4: f.flatness,
      flatW: flat(db, 80, 4000, 8),
      lowHigh: f.lowHighDb,
      sub: band(db, 40, 300) - band(db, 300, 1000),
      mid: band(db, 1000, 2000) - band(db, 80, 1000),
      harm: harm(db),
      prom: prom(db),
      cpp: cpp(db, 24000),
      cpp4: cpp(db, 4000),
      sd12: sd,
      rise: f.riseDb,
      pass: f.breathFrame ? 1 : 0,
    });
  }
  const list = byCat.get(clip.category) ?? [];
  list.push(...rows);
  byCat.set(clip.category, list);
  const fr = clipFrac.get(clip.category) ?? [];
  fr.push(rows.length ? rows.filter((r) => r.pass).length / rows.length : 0);
  clipFrac.set(clip.category, fr);
}

const pct = (v: number[], p: number) => {
  const s = [...v].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : NaN;
};
const keys = (process.env.KEYS ?? 'flat4,flatW,lowHigh,sub,mid,harm,sd12,rise,cpp,cpp4').split(',');
console.log('category        n     ' + keys.map((k) => k.padStart(18)).join(''));
for (const [cat, rows] of [...byCat].sort()) {
  const cells = keys.map((k) => {
    const v = rows.map((r) => r[k]);
    return `${pct(v, 0.1).toFixed(2)}/${pct(v, 0.5).toFixed(2)}/${pct(v, 0.9).toFixed(2)}`.padStart(18);
  });
  console.log(`${cat.padEnd(15)} ${String(rows.length).padStart(5)} ${cells.join('')}`);
}
console.log('\n(p10/p50/p90 over frames 14 dB above floor; level = ' + (arg('--level') ?? 'strong') + ', quiet room)');
