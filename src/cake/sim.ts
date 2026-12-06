/**
 * The candles, without any drawing: where they stand on the cake and how wind
 * puts them out. Pure TypeScript, so the scene, the offline proxy test
 * (tools/corpus/cake-proxy.ts) and the browser run all share one rule set.
 *
 * Units: the cake's radius is 1. +z points at the viewer, which is the bottom
 * of a phone's screen, where the mic is and where the breath comes from.
 */
import { BASE_RESISTANCE, MIN_RESISTANCE, RESISTANCE_JITTER, stepMeter } from '../detector/meter.ts';
import { YEAR_CANDLES_MAX, type CandleStyle } from '../link.ts';

export interface CandleSpot {
  x: number;
  z: number;
  /** Wick height above the cake top. */
  height: number;
  /** For number candles, the digit; -1 for a plain candle. */
  digit: number;
}

export interface Layout {
  candles: CandleSpot[];
  /** Where the piped name goes on the cake top: centre and the size it may use. */
  name: { x: number; z: number; width: number; height: number };
}

/** A small seeded PRNG (mulberry32), so a cake looks the same every time. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SPACING = 0.155;
const OUTER = 0.84;
const RING_STEP = 0.15;
export const YEAR_HEIGHT = 0.42;
export const DIGIT_HEIGHT = 0.5;
export const DIGIT_WIDTH = 0.3;

export function layout(age: number, style: CandleStyle): Layout {
  if (style === 'number' || age > YEAR_CANDLES_MAX) {
    const digits = String(Math.max(1, Math.round(age))).split('').map(Number);
    const gap = 0.07;
    const total = digits.length * DIGIT_WIDTH + (digits.length - 1) * gap;
    const candles = digits.map((d, i) => ({ x: -total / 2 + DIGIT_WIDTH / 2 + i * (DIGIT_WIDTH + gap), z: -0.3, height: DIGIT_HEIGHT, digit: d }));
    return { candles, name: { x: 0, z: 0.4, width: 1.3, height: 0.36 } };
  }
  const n = Math.max(1, Math.min(YEAR_CANDLES_MAX, Math.round(age)));
  if (n <= 3) {
    const candles = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.24, z: -0.38, height: YEAR_HEIGHT, digit: -1 }));
    return { candles, name: { x: 0, z: 0.28, width: 1.45, height: 0.42 } };
  }
  // Concentric rings from the rim inwards: count how many rings the candles
  // need, then share them out in proportion to each ring's circumference so
  // the inner ring isn't a lonely few.
  const radii: number[] = [];
  let capacity = 0;
  for (let k = 0; capacity < n; k++) {
    const r = OUTER - k * RING_STEP;
    radii.push(r);
    capacity += Math.max(1, Math.floor((2 * Math.PI * r) / SPACING));
  }
  const circ = radii.reduce((s, r) => s + r, 0);
  const per = radii.map((r) => Math.floor((n * r) / circ));
  let rest = n - per.reduce((s, c) => s + c, 0);
  for (let k = 0; rest > 0; k = (k + 1) % per.length, rest--) per[k]++;
  const rnd = seeded(n * 7919);
  const candles: CandleSpot[] = [];
  per.forEach((count, k) => {
    const r = radii[k];
    // Half a step off the front, so no candle stands dead centre on the name.
    const offset = k * 0.37 + Math.PI / 2 + Math.PI / count;
    for (let i = 0; i < count; i++) {
      const a = offset + (i / count) * Math.PI * 2 + (rnd() - 0.5) * 0.05;
      candles.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, height: YEAR_HEIGHT * (0.94 + rnd() * 0.1), digit: -1 });
    }
  });
  const inner = radii[radii.length - 1] - 0.13;
  return { candles, name: { x: 0, z: 0, width: Math.max(0.6, inner * 2 * 0.92), height: Math.max(0.26, inner * 0.8) } };
}

export type FlameState = 'lit' | 'out';

export interface Candle extends CandleSpot {
  resistance: number;
  meter: number;
  state: FlameState;
  /** Seconds since this flame went out (smoke and ember timing). */
  outFor: number;
  /** Scene time when it went out, or -1. */
  outAt: number;
  /** 0..1, how close the meter is to the resistance (drives guttering). */
  strain: number;
  /** Wind reaching this candle this frame, 0..1 (drives the lean). */
  felt: number;
}

/**
 * How quickly wind fades with depth across the cake, measured from the
 * nearest candle still lit. Real breath behaves this way: the front flames
 * take the gust, and once they're out it reaches the ones behind.
 */
export const REACH_FALLOFF = 1.0;
/** Lean still reaches the back a little even when the meter barely fills. */
const LEAN_FLOOR = 0.35;

export class CandleSim {
  candles: Candle[];
  t = 0;
  lastOutAt: number | null = null;
  private readonly outOrder: number[] = [];

  readonly lay: Layout;

  constructor(lay: Layout, seed = 1) {
    this.lay = lay;
    const rnd = seeded(seed);
    this.candles = lay.candles.map((c) => ({
      ...c,
      resistance: Math.max(MIN_RESISTANCE, BASE_RESISTANCE * (1 + (rnd() * 2 - 1) * RESISTANCE_JITTER)),
      meter: 0,
      state: 'lit' as FlameState,
      outFor: 0,
      outAt: -1,
      strain: 0,
      felt: 0,
    }));
  }

  get lit(): number {
    let n = 0;
    for (const c of this.candles) if (c.state === 'lit') n++;
    return n;
  }

  /** Indices in the order they went out. */
  get order(): readonly number[] {
    return this.outOrder;
  }

  relight(): void {
    for (const c of this.candles) {
      c.meter = 0;
      c.state = 'lit';
      c.outFor = 0;
      c.outAt = -1;
      c.strain = 0;
      c.felt = 0;
    }
    this.outOrder.length = 0;
    this.lastOutAt = null;
  }

  /** Advance by dt seconds at wind 0..1. Returns the indices that went out. */
  step(wind: number, dt: number): number[] {
    this.t += dt;
    let front = -Infinity;
    for (const c of this.candles) if (c.state === 'lit' && c.z > front) front = c.z;
    const out: number[] = [];
    this.candles.forEach((c, i) => {
      const reach = Math.exp(-REACH_FALLOFF * Math.max(0, front - c.z));
      if (c.state === 'out') {
        c.outFor += dt;
        c.felt = wind * reach;
        return;
      }
      c.meter = stepMeter(c.meter, wind, reach, dt);
      c.felt = wind * (LEAN_FLOOR + (1 - LEAN_FLOOR) * reach);
      c.strain = Math.min(1, c.meter / c.resistance);
      if (c.meter >= c.resistance) {
        c.state = 'out';
        c.outAt = this.t;
        c.outFor = 0;
        out.push(i);
        this.outOrder.push(i);
      }
    });
    if (out.length && this.lit === 0) this.lastOutAt = this.t;
    return out;
  }
}
