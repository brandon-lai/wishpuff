/**
 * Wishpuff breath detector.
 *
 * One pure module, no DOM and no Web Audio: a dB magnitude spectrum goes in
 * (exactly what AnalyserNode.getFloatFrequencyData gives), features and a
 * wind strength from 0 to 1 come out. The browser feeds it from a real
 * AnalyserNode; tools/ feeds it from spectrum.ts over decoded files, so the
 * whole corpus is scored by the same code that ships.
 *
 * Breath on a microphone is wind noise: loud, low, noisy and steady.
 *   loud   - low-band energy well above the room's calibrated floor
 *   low    - more energy below 1 kHz than in the hiss band above 2 kHz
 *   noisy  - spectral flatness of the low band, measured per sub-band so the
 *            natural downward slope of wind noise doesn't read as "tonal",
 *            while voiced speech and singing (harmonic combs) do
 *   shaped - a small logistic score over flatness and the spectrum's shape
 *            (eight band levels relative to the low band, 80 Hz to 3 kHz),
 *            smoothed over about 60 ms. Fitted on the corpus's TUNING split
 *            only (tools/corpus/features.ts, docs/phase0-results.md). It
 *            replaced the PRD's plain low/high ratio, which let loud talking
 *            through.
 *   unvoiced - no clearly harmonic frame (a peak 12 dB over its neighbours,
 *            120 Hz to 1.2 kHz) in the last 150 ms. Singing in a group is
 *            breathy between notes; this keeps those gaps from counting.
 *   steady - all of these hold for a minimum run of frames (about 100 ms)
 *
 * Strength is the low band's level above a reference that is the larger of
 * a fixed level and the room's floor plus a margin. A purely floor-relative
 * scale saturated in a quiet room, so soft and strong breaths both read 1.
 *
 * The method follows the wind-noise detection literature (spectral flatness,
 * low-frequency energy and band ratios); see CREDITS.md.
 */

export interface DetectorParams {
  /** Low band, Hz. Wind turbulence at a mic port lives here. */
  lowHz: [number, number];
  /** High (hiss) band, Hz. Whispers and "shh" live here. */
  highHz: [number, number];
  /** Number of equal-width sub-bands across the low band for flatness. */
  flatBands: number;
  /** dB above the floor the low band must reach to count as loud. */
  minRiseDb: number;
  /** Minimum sub-band spectral flatness (0..1) to count as noisy. */
  minFlatness: number;
  /** Minimum low-minus-high band level, dB, to count as low. */
  minLowHighDb: number;
  /** Consecutive breath frames, in ms, before a breath starts. */
  onsetMs: number;
  /** Non-breath frames, in ms, tolerated inside a breath before it ends. */
  holdMs: number;
  /** dB above the wind reference that maps to full strength. */
  rangeDb: number;
  /** Per-frame shape score: logistic weights over [flatness, band k - lowDb for k = 1..8]. */
  shapeWeights: number[];
  shapeBias: number;
  /** Band edges, Hz, for the shape score (nine edges, eight bands). */
  shapeEdges: number[];
  /** EMA time constant of the shape score, ms. */
  shapeEmaMs: number;
  /** Smoothed shape score needed for a breath frame, 0..1. */
  minShape: number;
  /** Voice veto: a loud frame whose harmonic prominence reaches this, dB, ... */
  vetoPromDb: number;
  /** ... blocks breath frames for this long, ms. */
  vetoMs: number;
  /** Wind reference: max(windRefDb, floor + windAboveFloorDb). */
  windRefDb: number;
  windAboveFloorDb: number;
  /** Smoothing time constants, ms. */
  attackMs: number;
  releaseMs: number;
  /** Calibration length, ms. Listened to in silence. */
  calibrateMs: number;
  /** Floor above which we suggest getting closer, dBFS-ish (analyser dB). */
  loudFloorDb: number;
  /**
   * Lowest floor allowed, analyser dB. A real mic always hisses; an OS that
   * hands over digital silence mustn't make the next whisper a huge rise.
   */
  minFloorDb: number;
  /** Floor adaptation rates outside a breath, dB per second. */
  floorRiseDbPerS: number;
  floorFallDbPerS: number;
}

export const DEFAULT_PARAMS: DetectorParams = {
  lowHz: [80, 1000],
  highHz: [2000, 8000],
  flatBands: 4,
  minRiseDb: 14,
  minFlatness: 0.3,
  // The shape score subsumes the PRD's low/high ratio; kept for /lab only.
  minLowHighDb: -99,
  onsetMs: 100,
  holdMs: 60,
  rangeDb: 30,
  shapeWeights: [7.306, 0.012, -0.055, -0.062, -0.125, 0.023, 0.014, 0.031, -0.054],
  shapeBias: -4.296,
  shapeEdges: [80, 150, 250, 400, 600, 1000, 1500, 2000, 3000],
  shapeEmaMs: 60,
  minShape: 0.6,
  vetoPromDb: 12,
  vetoMs: 150,
  windRefDb: -72,
  windAboveFloorDb: 3,
  attackMs: 40,
  releaseMs: 260,
  calibrateMs: 1000,
  loudFloorDb: -62,
  minFloorDb: -125,
  floorRiseDbPerS: 2,
  floorFallDbPerS: 12,
};

export type GateState = 'calibrating' | 'idle' | 'candidate' | 'breath';

export interface Features {
  /** Mean power of the low band, dB. */
  lowDb: number;
  /** Mean power of the high band, dB. */
  highDb: number;
  /** lowDb - highDb. */
  lowHighDb: number;
  /** Mean sub-band spectral flatness of the low band, 0..1. */
  flatness: number;
  /** lowDb - floor. */
  riseDb: number;
  /** Per-frame shape score, 0..1 (before smoothing). */
  shape: number;
  /** Harmonic prominence: mean of the three strongest peaks over their local median, dB. */
  prominenceDb: number;
}

export interface DetectorFrame extends Features {
  t: number;
  floorDb: number;
  state: GateState;
  /** All three per-frame checks passed. */
  breathFrame: boolean;
  /** Smoothed shape score, 0..1. */
  shapeSmooth: number;
  pass: { loud: boolean; low: boolean; noisy: boolean; shaped: boolean; unvoiced: boolean };
  /** Is a breath in progress (after the onset run)? */
  breathing: boolean;
  /** Smoothed wind strength, 0..1. Zero unless breathing or releasing. */
  wind: number;
  /** True on the single frame a breath starts. */
  onset: boolean;
  /** True while the calibrated floor is so high a breath may not clear it. */
  tooLoud: boolean;
}

const LN10_10 = Math.LN10 / 10;

/** Mean of power over [a, b) of a dB spectrum, returned in dB. */
function bandDb(db: Float32Array, a: number, b: number): number {
  let s = 0;
  for (let i = a; i < b; i++) s += Math.exp(db[i] * LN10_10);
  return 10 * Math.log10(s / Math.max(1, b - a) + 1e-30);
}

/** Geometric over arithmetic mean of power over [a, b). */
function flatnessOf(db: Float32Array, a: number, b: number): number {
  let logSum = 0;
  let sum = 0;
  const n = b - a;
  if (n <= 0) return 0;
  for (let i = a; i < b; i++) {
    const d = Math.max(db[i], -200);
    logSum += d * LN10_10;
    sum += Math.exp(d * LN10_10);
  }
  const geo = Math.exp(logSum / n);
  return geo / (sum / n + 1e-30);
}

const promScratch: number[] = [];
const promPeaks: number[] = [];
/** Mean of the three strongest local peaks over the median of their +-w neighbourhood, dB. */
function prominenceOf(db: Float32Array, a: number, b: number, w: number): number {
  promPeaks.length = 0;
  for (let i = Math.max(a, w); i < b && i + w < db.length; i++) {
    if (!(db[i] >= db[i - 1] && db[i] >= db[i + 1])) continue;
    promScratch.length = 0;
    for (let j = i - w; j <= i + w; j++) promScratch.push(db[j]);
    promScratch.sort((x, y) => x - y);
    promPeaks.push(db[i] - promScratch[w]);
  }
  if (!promPeaks.length) return 0;
  promPeaks.sort((x, y) => y - x);
  const n = Math.min(3, promPeaks.length);
  let s = 0;
  for (let k = 0; k < 3; k++) s += promPeaks[Math.min(k, n - 1)];
  return s / 3;
}

export class BreathDetector {
  readonly params: DetectorParams;
  private readonly binHz: number;
  private readonly bins: number;
  private lowA = 0;
  private lowB = 0;
  private highA = 0;
  private highB = 0;
  private subBands: Array<[number, number]> = [];
  private shapeBands: Array<[number, number]> = [];
  private shapeS = 0;
  private promA = 0;
  private promB = 0;
  private promW = 3;
  private sinceVoice = Infinity;

  private t = 0;
  private calib: number[] = [];
  private floor = -Infinity;
  private run = 0;
  private gap = 0;
  private breathing = false;
  private wind = 0;
  /** Extra dB added to the floor while the app's own sound plays. */
  private duck = 0;

  constructor(sampleRate: number, fftSize: number, params: Partial<DetectorParams> = {}) {
    this.params = { ...DEFAULT_PARAMS, ...params };
    this.binHz = sampleRate / fftSize;
    this.bins = fftSize / 2;
    this.layout();
  }

  private layout(): void {
    const p = this.params;
    const bin = (hz: number) => Math.min(this.bins, Math.max(1, Math.round(hz / this.binHz)));
    this.lowA = bin(p.lowHz[0]);
    this.lowB = bin(p.lowHz[1]);
    this.highA = bin(p.highHz[0]);
    this.highB = bin(p.highHz[1]);
    this.subBands = [];
    const w = (this.lowB - this.lowA) / p.flatBands;
    for (let k = 0; k < p.flatBands; k++) {
      this.subBands.push([Math.round(this.lowA + k * w), Math.round(this.lowA + (k + 1) * w)]);
    }
    this.promA = bin(120);
    this.promB = bin(1200);
    this.promW = Math.max(3, Math.round(140 / this.binHz));
    this.shapeBands = [];
    for (let k = 0; k + 1 < p.shapeEdges.length; k++) {
      this.shapeBands.push([bin(p.shapeEdges[k]), bin(p.shapeEdges[k + 1])]);
    }
  }

  /** Change thresholds live (the /lab sliders). Band edits re-layout bins. */
  set(params: Partial<DetectorParams>): void {
    Object.assign(this.params, params);
    this.layout();
  }

  /** Start over, including a fresh calibration. */
  reset(): void {
    this.t = 0;
    this.calib = [];
    this.floor = -Infinity;
    this.run = 0;
    this.gap = 0;
    this.breathing = false;
    this.wind = 0;
    this.shapeS = 0;
    this.sinceVoice = Infinity;
  }

  /**
   * The app is playing its own sound at roughly this level (0..1). The
   * detector raises its loudness bar while it does, so a whoosh that leaks
   * back into the mic can't feed itself (the self-feedback trap).
   */
  setAppSound(level: number): void {
    this.duck = Math.max(0, Math.min(1, level)) * 8;
  }

  get calibrated(): boolean {
    return this.floor > -Infinity;
  }

  get floorDb(): number {
    return this.floor;
  }

  features(db: Float32Array): Features {
    const lowDb = bandDb(db, this.lowA, this.lowB);
    const highDb = bandDb(db, this.highA, this.highB);
    let f = 0;
    for (const [a, b] of this.subBands) f += flatnessOf(db, a, b);
    f /= this.subBands.length;
    const p = this.params;
    let z = p.shapeBias + p.shapeWeights[0] * f;
    for (let k = 0; k < this.shapeBands.length; k++) {
      const [a, b] = this.shapeBands[k];
      z += p.shapeWeights[k + 1] * (bandDb(db, a, b) - lowDb);
    }
    const shape = 1 / (1 + Math.exp(-z));
    const prominenceDb = prominenceOf(db, this.promA, this.promB, this.promW);
    return { lowDb, highDb, lowHighDb: lowDb - highDb, flatness: f, riseDb: lowDb - this.floor, shape, prominenceDb };
  }

  /** Feed one spectrum frame. dtMs is the time since the previous frame. */
  process(db: Float32Array, dtMs: number): DetectorFrame {
    const p = this.params;
    this.t += dtMs;
    const ft = this.features(db);

    if (!this.calibrated) {
      this.calib.push(ft.lowDb);
      if (this.t >= p.calibrateMs) {
        // Median rather than mean, so a stray knock during calibration
        // doesn't lift the floor.
        const s = [...this.calib].sort((a, b) => a - b);
        this.floor = Math.max(p.minFloorDb, s[Math.floor(s.length / 2)]);
        this.calib = [];
      }
      return {
        ...ft,
        riseDb: 0,
        t: this.t,
        floorDb: this.floor,
        state: 'calibrating',
        breathFrame: false,
        shapeSmooth: 0,
        pass: { loud: false, low: false, noisy: false, shaped: false, unvoiced: false },
        breathing: false,
        wind: 0,
        onset: false,
        tooLoud: false,
      };
    }

    const rise = ft.lowDb - this.floor;
    const loud = rise >= p.minRiseDb + this.duck;
    const low = ft.lowHighDb >= p.minLowHighDb;
    const noisy = ft.flatness >= p.minFlatness;
    // Quiet frames count as zero, so the score has to build up over loud ones.
    this.shapeS += ((loud ? ft.shape : 0) - this.shapeS) * (1 - Math.exp(-dtMs / p.shapeEmaMs));
    const shaped = this.shapeS >= p.minShape;
    if (loud && ft.prominenceDb >= p.vetoPromDb) this.sinceVoice = 0;
    else this.sinceVoice += dtMs;
    const unvoiced = this.sinceVoice > p.vetoMs;
    const breathFrame = loud && low && noisy && shaped && unvoiced;

    let onset = false;
    if (breathFrame) {
      this.run += dtMs;
      this.gap = 0;
      if (!this.breathing && this.run >= p.onsetMs) {
        this.breathing = true;
        onset = true;
      }
    } else {
      this.gap += dtMs;
      if (!this.breathing || this.gap > p.holdMs) {
        this.run = 0;
        this.breathing = false;
      }
    }

    // Floor tracks the room only outside breath, rising slowly (a fan
    // switching on) and falling faster (the room getting quieter).
    if (!this.breathing && !breathFrame) {
      const d = ft.lowDb - this.floor;
      const s = dtMs / 1000;
      if (d > 0) this.floor += Math.min(d, p.floorRiseDbPerS * s);
      else this.floor += Math.max(d, -p.floorFallDbPerS * s);
      if (this.floor < p.minFloorDb) this.floor = p.minFloorDb;
    }

    const ref = Math.max(p.windRefDb, this.floor + p.windAboveFloorDb) + this.duck;
    const target = this.breathing ? Math.max(0.08, Math.min(1, (ft.lowDb - ref) / p.rangeDb)) : 0;
    const tau = target > this.wind ? p.attackMs : p.releaseMs;
    const k = 1 - Math.exp(-dtMs / tau);
    this.wind += (target - this.wind) * k;
    if (this.wind < 1e-3) this.wind = 0;

    return {
      ...ft,
      riseDb: rise,
      t: this.t,
      floorDb: this.floor,
      state: this.breathing ? 'breath' : this.run > 0 ? 'candidate' : 'idle',
      breathFrame,
      shapeSmooth: this.shapeS,
      pass: { loud, low, noisy, shaped, unvoiced },
      breathing: this.breathing,
      wind: this.wind,
      onset,
      tooLoud: this.floor > p.loudFloorDb,
    };
  }
}
