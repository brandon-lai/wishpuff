/**
 * Tuning sweep (TUNING split only). Precomputes per-frame band energies and
 * features for every tuning scene once, then replays the detector's gate,
 * floor, wind and candle meter for many candidate rules in milliseconds.
 * The winning rule is then implemented in src/detector/detector.ts and
 * re-scored with the real harness (score.ts), which is the only number
 * that counts.
 *
 *   node tools/corpus/sweep.ts build      # writes $CORPUS/cache/sweep-tune.bin
 *   node tools/corpus/sweep.ts run        # evaluates the candidates below
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { FFT } from '../../src/detector/fft.ts';
import { Spectrum } from '../../src/detector/spectrum.ts';
import { stepMeter, MIN_RESISTANCE } from '../../src/detector/meter.ts';
import { SR } from './audio.ts';
import { beds, CORPUS, manifest, MUST_NOT, render, scenesFor } from './score.ts';

const N = 2048;
const binHz = SR / N;
const EDGES = [40, 80, 150, 250, 400, 600, 1000, 1500, 2000, 3000, 4000, 8000];
const NB = EDGES.length - 1;
// per frame: NB band powers (linear mean per bin), flat4 (80..1000), cpp, prom
const NF = NB + 3;
const LN = Math.LN10 / 10;
const file = `${CORPUS}/cache/sweep-tune.bin`;

interface SceneMeta {
  id: string;
  category: string;
  level: number;
  bed: string;
  chain: boolean;
  ev: [number, number];
  frames: number;
  offset: number;
}

const cf = new FFT(N);
const cre = new Float64Array(N);
const cim = new Float64Array(N);
function cpp(db: Float32Array): number {
  const kMax = Math.round(4000 / binHz);
  let peak = -Infinity;
  for (let k = 0; k < N / 2; k++) if (db[k] > peak) peak = db[k];
  const L = new Float64Array(N / 2);
  let m = 0;
  for (let k = 0; k < kMax; k++) (L[k] = Math.max(db[k], peak - 90)), (m += L[k]);
  m /= kMax;
  for (let k = kMax; k < N / 2; k++) L[k] = m;
  for (let i = 0; i < N; i++) {
    const k = i <= N / 2 ? i : N - i;
    cre[cf.rev[i]] = L[Math.min(k, N / 2 - 1)];
    cim[cf.rev[i]] = 0;
  }
  cf.run(cre, cim);
  const qa = Math.round(SR / 500);
  const qb = Math.round(SR / 70);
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
function flat4(db: Float32Array): number {
  const a0 = Math.round(80 / binHz);
  const b0 = Math.round(1000 / binHz);
  const w = (b0 - a0) / 4;
  let f = 0;
  for (let k = 0; k < 4; k++) {
    const a = Math.round(a0 + k * w);
    const b = Math.round(a0 + (k + 1) * w);
    let ls = 0, s = 0;
    for (let i = a; i < b; i++) {
      const d = Math.max(db[i], -200);
      ls += d * LN;
      s += Math.exp(d * LN);
    }
    f += Math.exp(ls / (b - a)) / (s / (b - a) + 1e-30);
  }
  return f / 4;
}

function prom(db: Float32Array): number {
  const a = Math.round(120 / binHz);
  const b = Math.round(1200 / binHz);
  const W = Math.max(3, Math.round(140 / binHz));
  const out: number[] = [];
  const nb: number[] = [];
  for (let i = a; i < b; i++) {
    if (!(db[i] >= db[i - 1] && db[i] >= db[i + 1])) continue;
    nb.length = 0;
    for (let j = i - W; j <= i + W; j++) nb.push(db[j]);
    nb.sort((x, y) => x - y);
    out.push(db[i] - nb[W]);
  }
  out.sort((x, y) => y - x);
  return out.length ? (out[0] + (out[1] ?? out[0]) + (out[2] ?? out[0])) / 3 : 0;
}

function build(): void {
  const all = manifest();
  const clips = all.filter((c) => c.split === 'tune');
  const pool = beds(all, 'tune');
  const scenes = scenesFor(clips);
  const metas: SceneMeta[] = [];
  const chunks: Float32Array[] = [];
  let offset = 0;
  scenes.forEach((sc, idx) => {
    const { x, ev } = render(sc, pool, idx);
    const spec = new Spectrum(N, 0);
    const hop = SR / 60;
    const nFr = Math.floor(x.length / hop);
    const buf = new Float32Array(nFr * NF);
    for (let f = 0; f < nFr; f++) {
      const db = spec.frame(x, Math.round((f + 1) * hop));
      for (let b = 0; b < NB; b++) {
        const a = Math.max(1, Math.round(EDGES[b] / binHz));
        const z = Math.round(EDGES[b + 1] / binHz);
        let s = 0;
        for (let i = a; i < z; i++) s += Math.exp(Math.max(db[i], -200) * LN);
        buf[f * NF + b] = s / (z - a);
      }
      buf[f * NF + NB] = flat4(db);
      buf[f * NF + NB + 1] = cpp(db);
      buf[f * NF + NB + 2] = prom(db);
    }
    metas.push({ id: sc.clip.id, category: sc.clip.category, level: sc.level, bed: sc.bed, chain: sc.chain, ev, frames: nFr, offset });
    offset += nFr * NF;
    chunks.push(buf);
    if (idx % 100 === 0) console.error(`${idx}/${scenes.length}`);
  });
  const all32 = new Float32Array(offset);
  let o = 0;
  for (const c of chunks) all32.set(c, o), (o += c.length);
  writeFileSync(file, Buffer.from(all32.buffer));
  writeFileSync(file + '.json', JSON.stringify(metas));
  console.error(`built ${metas.length} scenes, ${(all32.byteLength / 1e6).toFixed(0)} MB`);
}

export interface Rule {
  name: string;
  low: [number, number]; // band index range [a, b) for the low band
  high: [number, number];
  tiltSplit: number; // band index: tilt = power(low.a..split) - power(split..low.b)
  minRise: number;
  minLowHigh: number;
  minFlat: number;
  minTilt: number;
  maxCpp: number;
  onsetMs: number;
  holdMs: number;
  rangeDb: number;
  attackMs: number;
  releaseMs: number;
  floorRise: number;
  floorFall: number;
  minFloorDb: number;
  /** Require the low band to stay within this many dB of its running max over the onset run (steadiness). */
  maxDipDb: number;
  /** Optional logistic score over [flat4, b1..b8 relative to lowDb]; null = off. */
  model: { w: number[]; bias: number } | null;
  /** EMA time constant for the score, ms. */
  emaMs: number;
  /** Smoothed score needed for a breath frame. */
  pTh: number;
  /** Wind reference: max(absA, floor + absK); null absA = floor-relative (legacy). */
  absA: number | null;
  absK: number;
  /** Max std-dev of lowDb over the last sdFrames frames for a breath frame. */
  maxSd: number;
  sdFrames: number;
  /** Voice veto: a loud frame with prominence >= vetoProm blocks breath frames for vetoMs. */
  vetoProm: number;
  vetoMs: number;
}

export const BASE: Rule = {
  name: 'r1-shipped',
  low: [1, 6], // 80..1000
  high: [8, 11], // 2000..8000
  tiltSplit: 3,
  minRise: 14,
  minLowHigh: 6,
  minFlat: 0.3,
  minTilt: -99,
  maxCpp: 99,
  onsetMs: 100,
  holdMs: 60,
  rangeDb: 24,
  attackMs: 40,
  releaseMs: 260,
  floorRise: 2,
  floorFall: 12,
  minFloorDb: -125,
  maxDipDb: 99,
  model: null,
  emaMs: 100,
  pTh: 0.5,
  absA: null,
  absK: 6,
  maxSd: 99,
  sdFrames: 12,
  vetoProm: 999,
  vetoMs: 0,
};

function bandDb(fr: Float32Array, o: number, a: number, b: number): number {
  let s = 0;
  let bins = 0;
  for (let k = a; k < b; k++) {
    const nb = Math.round(EDGES[k + 1] / binHz) - Math.max(1, Math.round(EDGES[k] / binHz));
    s += fr[o + k] * nb;
    bins += nb;
  }
  return 10 * Math.log10(s / bins + 1e-30);
}

export interface SimResult {
  meta: SceneMeta;
  onsets: number[];
  detected: boolean;
  latencyMs: number | null;
  candle: boolean;
  peakWind: number;
}

export function simulate(r: Rule, meta: SceneMeta, data: Float32Array): SimResult {
  const dt = 1000 / 60;
  let floor = -Infinity;
  const calib: number[] = [];
  let run = 0, gap = 0, breathing = false, wind = 0, meter = 0, candle = false;
  let runMax = -Infinity;
  let pS = 0;
  const hist: number[] = [];
  let sinceVoice = Infinity;
  const onsets: number[] = [];
  const winds: number[] = [];
  for (let f = 0; f < meta.frames; f++) {
    const o = meta.offset + f * NF;
    const t = ((f + 1) * (SR / 60)) / SR;
    const lowDb = bandDb(data, o, r.low[0], r.low[1]);
    if (floor === -Infinity) {
      calib.push(lowDb);
      if ((f + 1) * dt >= 1000) {
        const s = [...calib].sort((a, b) => a - b);
        floor = Math.max(r.minFloorDb, s[Math.floor(s.length / 2)]);
      }
      continue;
    }
    const highDb = bandDb(data, o, r.high[0], r.high[1]);
    const tilt = bandDb(data, o, r.low[0], r.tiltSplit) - bandDb(data, o, r.tiltSplit, r.low[1]);
    const rise = lowDb - floor;
    hist.push(lowDb);
    if (hist.length > r.sdFrames) hist.shift();
    let sdOk = true;
    if (r.maxSd < 99) {
      let m = 0;
      for (const v of hist) m += v;
      m /= hist.length;
      let q = 0;
      for (const v of hist) q += (v - m) * (v - m);
      sdOk = Math.sqrt(q / hist.length) <= r.maxSd;
    }
    let modelOk = true;
    if (r.model) {
      let z = r.model.bias + r.model.w[0] * data[o + NB];
      for (let k = 1; k <= 8; k++) z += r.model.w[k] * (10 * Math.log10(data[o + k] + 1e-30) - lowDb);
      const pr = rise >= r.minRise ? 1 / (1 + Math.exp(-z)) : 0;
      pS += (pr - pS) * (1 - Math.exp(-dt / r.emaMs));
      modelOk = pS >= r.pTh;
    }
    if (rise >= r.minRise && data[o + NB + 2] >= r.vetoProm) sinceVoice = 0;
    else sinceVoice += dt;
    const bf =
      sinceVoice > r.vetoMs &&
      modelOk &&
      sdOk &&
      rise >= r.minRise &&
      lowDb - highDb >= r.minLowHigh &&
      data[o + NB] >= r.minFlat &&
      tilt >= r.minTilt &&
      data[o + NB + 1] <= r.maxCpp;
    if (bf) {
      if (run === 0) runMax = lowDb;
      runMax = Math.max(runMax, lowDb);
      const steady = runMax - lowDb <= r.maxDipDb;
      run = steady ? run + dt : 0;
      gap = 0;
      if (!breathing && run >= r.onsetMs) {
        breathing = true;
        onsets.push(t);
      }
    } else {
      gap += dt;
      if (!breathing || gap > r.holdMs) {
        run = 0;
        breathing = false;
      }
    }
    if (!breathing && !bf) {
      const d = lowDb - floor;
      const s = dt / 1000;
      floor += d > 0 ? Math.min(d, r.floorRise * s) : Math.max(d, -r.floorFall * s);
      if (floor < r.minFloorDb) floor = r.minFloorDb;
    }
    const target = !breathing
      ? 0
      : r.absA === null
        ? Math.max(0, Math.min(1, (rise - r.minRise) / r.rangeDb + 0.08))
        : Math.max(0.08, Math.min(1, (lowDb - Math.max(r.absA, floor + r.absK)) / r.rangeDb));
    const tau = target > wind ? r.attackMs : r.releaseMs;
    wind += (target - wind) * (1 - Math.exp(-dt / tau));
    if (wind < 1e-3) wind = 0;
    meter = stepMeter(meter, wind, 1, dt / 1000);
    if (meter >= MIN_RESISTANCE) candle = true;
    if (t >= meta.ev[0] && t <= meta.ev[1] + 0.3) winds.push(wind);
  }
  const inEv = (t: number) => t >= meta.ev[0] - 0.05 && t <= meta.ev[1] + 0.3;
  const ev = onsets.filter(inEv);
  winds.sort((a, b) => a - b);
  return {
    meta,
    onsets,
    detected: ev.length > 0,
    latencyMs: ev.length ? (ev[0] - meta.ev[0]) * 1000 : null,
    candle,
    peakWind: winds.length ? winds[Math.floor(winds.length * 0.95)] : 0,
  };
}

const pc = (v: number[], p: number) => {
  const s = [...v].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.floor(p * s.length))] : NaN;
};

export function summarise(rs: SimResult[]): Record<string, string | number> {
  const q = (f: (s: SimResult) => boolean) => rs.filter(f);
  const ok = (s: SimResult) => s.detected && s.candle;
  const share = (xs: SimResult[], f: (s: SimResult) => boolean) => (xs.length ? xs.filter(f).length / xs.length : NaN);
  const bc = (lvl: number, bed: string, chain = false) => q((s) => s.meta.category === 'blow_close' && s.meta.level === lvl && s.meta.bed === bed && s.meta.chain === chain);
  const lat = bc(-16, 'quiet').filter((s) => s.detected).map((s) => s.latencyMs!);
  const mustNot = q((s) => MUST_NOT.has(s.meta.category));
  const strong = bc(-16, 'quiet').map((s) => s.peakWind);
  const soft = bc(-40, 'quiet').map((s) => s.peakWind);
  const falseBy: Record<string, number> = {};
  for (const s of mustNot) if (s.candle) falseBy[s.meta.category] = (falseBy[s.meta.category] ?? 0) + 1;
  return {
    B1a: +share(bc(-16, 'quiet'), ok).toFixed(2),
    B1b: +share(bc(-16, 'loud'), ok).toFixed(2),
    B2: +share(bc(-28, 'quiet'), ok).toFixed(2),
    B4: +share([...bc(-16, 'quiet', true), ...bc(-16, 'loud', true)], ok).toFixed(2),
    lat50: Math.round(pc(lat, 0.5)),
    lat90: Math.round(pc(lat, 0.9)),
    w16: +pc(strong, 0.5).toFixed(2),
    w40: +pc(soft, 0.5).toFixed(2),
    far: +share(q((s) => s.meta.category === 'blow_far' && s.meta.level === -16 && !s.meta.chain), ok).toFixed(2),
    F: mustNot.filter((s) => s.candle).length,
    Fby: Object.entries(falseBy).map(([k, v]) => `${k}:${v}`).join(' '),
    on: mustNot.filter((s) => s.onsets.length).length,
  };
}

export function load(): { metas: SceneMeta[]; data: Float32Array } {
  const metas = JSON.parse(readFileSync(file + '.json', 'utf8')) as SceneMeta[];
  const b = readFileSync(file);
  return { metas, data: new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const cmd = process.argv[2];
  if (cmd === 'build' || !existsSync(file)) build();
  if (cmd === 'run') {
    const { metas, data } = load();
    const variants: Rule[] = JSON.parse(process.argv[3] ?? '[]').map((v: Partial<Rule>) => ({ ...BASE, ...v }));
    if (!variants.length) variants.push(BASE);
    for (const v of variants) {
      const rs = metas.map((m) => simulate(v, m, data));
      console.log(v.name.padEnd(24), JSON.stringify(summarise(rs)));
    }
  }
}
