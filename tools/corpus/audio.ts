/** Offline audio helpers for the corpus harness (Node only). */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export const SR = 48000;

/** Decode any file to mono float32 at 48 kHz with ffmpeg, cached as .f32. */
export function decode(path: string, cacheDir?: string): Float32Array {
  const cache = cacheDir ? `${cacheDir}/${path.split('/').pop()}.f32` : '';
  if (cache && existsSync(cache)) {
    const b = readFileSync(cache);
    return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4).slice();
  }
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {
    maxBuffer: 1 << 30,
  });
  if (r.status !== 0) throw new Error(`ffmpeg failed on ${path}: ${r.stderr}`);
  const b = r.stdout as Buffer;
  const x = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4).slice();
  if (cache) {
    mkdirSync(dirname(cache), { recursive: true });
    writeFileSync(cache, Buffer.from(x.buffer));
  }
  return x;
}

export const db = (g: number) => 20 * Math.log10(Math.max(g, 1e-12));
export const gain = (d: number) => Math.pow(10, d / 20);

/** 10 ms block RMS values. */
export function blocks(x: Float32Array, ms = 10): Float32Array {
  const n = Math.round((SR * ms) / 1000);
  const out = new Float32Array(Math.floor(x.length / n));
  for (let b = 0; b < out.length; b++) {
    let s = 0;
    for (let i = b * n; i < (b + 1) * n; i++) s += x[i] * x[i];
    out[b] = Math.sqrt(s / n);
  }
  return out;
}

/** RMS over the blocks within `withinDb` of the loudest block (the "active" part). */
export function activeRms(x: Float32Array, withinDb = 20): number {
  const b = blocks(x);
  let peak = 0;
  for (const v of b) peak = Math.max(peak, v);
  const th = peak * gain(-withinDb);
  let s = 0;
  let n = 0;
  for (const v of b) if (v >= th) (s += v * v), n++;
  return Math.sqrt(s / Math.max(1, n));
}

/** First and last sample of the active part (blocks within withinDb of peak). */
export function activeSpan(x: Float32Array, withinDb = 20): [number, number] {
  const b = blocks(x);
  let peak = 0;
  for (const v of b) peak = Math.max(peak, v);
  const th = peak * gain(-withinDb);
  let a = -1;
  let z = -1;
  for (let i = 0; i < b.length; i++) if (b[i] >= th) (a < 0 && (a = i), (z = i));
  const n = SR / 100;
  return [Math.max(0, a) * n, (z + 1) * n];
}

/** Trim leading and trailing near-silence, then cap the length. */
export function trim(x: Float32Array, maxS = 12, withinDb = 45): Float32Array {
  const [a, z] = activeSpan(x, withinDb);
  const pad = SR * 0.05;
  const s = Math.max(0, a - pad);
  const e = Math.min(x.length, z + pad, s + maxS * SR);
  return x.slice(s, e);
}

export function scaleTo(x: Float32Array, targetDbfs: number): Float32Array {
  const g = gain(targetDbfs) / Math.max(activeRms(x), 1e-9);
  const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) y[i] = x[i] * g;
  return y;
}

/** Loop or cut `bed` to `len` samples at `dbfs` overall RMS. */
export function bedOf(bed: Float32Array, len: number, dbfs: number, startAt = 0): Float32Array {
  let s = 0;
  for (let i = 0; i < bed.length; i++) s += bed[i] * bed[i];
  const g = gain(dbfs) / Math.max(Math.sqrt(s / bed.length), 1e-9);
  const y = new Float32Array(len);
  for (let i = 0; i < len; i++) y[i] = bed[(i + startAt) % bed.length] * g;
  return y;
}

/** Deterministic PRNG (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A microphone's own self-noise: very quiet, slightly pink. */
export function micNoise(len: number, dbfs: number, seed = 1): Float32Array {
  const r = rng(seed);
  const y = new Float32Array(len);
  let b0 = 0;
  let b1 = 0;
  for (let i = 0; i < len; i++) {
    const w = r() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099046;
    b1 = 0.963 * b1 + w * 0.2965;
    y[i] = b0 + b1 + w * 0.1848;
  }
  return bedOf(y, len, dbfs);
}

/** Add `ev` into `bed` at sample offset `at` (in place on bed). */
export function addAt(bed: Float32Array, ev: Float32Array, at: number): Float32Array {
  for (let i = 0; i < ev.length && at + i < bed.length; i++) bed[at + i] += ev[i];
  return bed;
}

/**
 * A phone-like capture chain, standing in for a platform that ignores the
 * request to turn processing off: a 2nd-order high-pass at 120 Hz, a fast
 * compressor (4:1 above -24 dBFS), a slow automatic gain control towards
 * -20 dBFS (max +18 dB), and a soft clip.
 */
export function phoneChain(x: Float32Array): Float32Array {
  const y = new Float32Array(x.length);
  // RBJ biquad high-pass, Q = 0.707
  const f0 = 120;
  const w0 = (2 * Math.PI * f0) / SR;
  const al = Math.sin(w0) / (2 * Math.SQRT1_2);
  const c = Math.cos(w0);
  const a0 = 1 + al;
  const b0 = (1 + c) / 2 / a0;
  const b1 = -(1 + c) / a0;
  const b2 = b0;
  const a1 = (-2 * c) / a0;
  const a2 = (1 - al) / a0;
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  let env = 0;
  let agc = 1;
  let lvl = 1e-4;
  const atk = Math.exp(-1 / (0.005 * SR));
  const rel = Math.exp(-1 / (0.1 * SR));
  const agcK = Math.exp(-1 / (1.5 * SR));
  const lvlK = Math.exp(-1 / (0.4 * SR));
  for (let i = 0; i < x.length; i++) {
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x[i];
    y2 = y1;
    y1 = v;
    const a = Math.abs(v);
    env = a > env ? atk * env + (1 - atk) * a : rel * env + (1 - rel) * a;
    const envDb = db(env);
    const over = envDb - -24;
    const comp = over > 0 ? gain(-over * (1 - 1 / 4)) : 1;
    const u = v * comp;
    lvl = lvlK * lvl + (1 - lvlK) * u * u;
    const want = Math.min(gain(18), gain(-20) / Math.sqrt(lvl + 1e-12));
    agc = agcK * agc + (1 - agcK) * want;
    y[i] = Math.tanh(u * agc);
  }
  return y;
}

export function writeWav16(path: string, x: Float32Array): void {
  const n = x.length;
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + n * 2, 4);
  b.write('WAVE', 8);
  b.write('fmt ', 12);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, b);
}
