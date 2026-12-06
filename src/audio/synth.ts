/**
 * Wishpuff's own sounds, synthesised as plain sample arrays so the very same
 * samples play in the browser and get mixed back into the detector's input in
 * the self-feedback test (tools/corpus/feedback.ts).
 *
 * The feedback trap: echo cancellation is off and a phone's speaker sits next
 * to its mic. A whoosh is broadband noise, exactly what the detector hunts
 * for, so a whoosh that blew more seeds would be a loop. Every sound here is
 * high-passed twice at 2.4 kHz (24 dB per octave), well above the detector's
 * 80 Hz to 1 kHz band, and plays quietly. The detector also raises its bar
 * while the app is making a sound (BreathDetector.setAppSound).
 */

/** Deterministic PRNG (mulberry32). */
export function prng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** In-place RBJ biquad high-pass. */
function highpass(x: Float32Array, sr: number, hz: number, q = Math.SQRT1_2): void {
  const w = (2 * Math.PI * hz) / sr;
  const cos = Math.cos(w);
  const alpha = Math.sin(w) / (2 * q);
  const a0 = 1 + alpha;
  const b0 = (1 + cos) / 2 / a0;
  const b1 = -(1 + cos) / a0;
  const b2 = b0;
  const a1 = (-2 * cos) / a0;
  const a2 = (1 - alpha) / a0;
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const x0 = x[i];
    const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
    x[i] = y0;
  }
}

export const APP_SOUND_HPF_HZ = 2400;

function airy(x: Float32Array, sr: number): void {
  highpass(x, sr, APP_SOUND_HPF_HZ);
  highpass(x, sr, APP_SOUND_HPF_HZ);
}

function normalise(x: Float32Array, peak: number): Float32Array {
  let m = 0;
  for (const v of x) m = Math.max(m, Math.abs(v));
  const g = m > 0 ? peak / m : 0;
  for (let i = 0; i < x.length; i++) x[i] *= g;
  return x;
}

/** A soft swell-and-tail of airy noise, as seeds leave. Peak 1. */
export function whoosh(sr: number, seconds = 0.9, seed = 1): Float32Array {
  const n = Math.round(sr * seconds);
  const r = prng(seed);
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const env = Math.sin(Math.PI * Math.min(1, t * 2.2)) ** 2 * (t < 0.45 ? 1 : Math.exp(-(t - 0.45) * 5));
    x[i] = (r() * 2 - 1) * env;
  }
  airy(x, sr);
  return normalise(x, 1);
}

/** Quiet looping room tone: high air with a slow drift. Peak 1. */
export function roomTone(sr: number, seconds = 6, seed = 7): Float32Array {
  const n = Math.round(sr * seconds);
  const r = prng(seed);
  const x = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    // A whole number of drift cycles, so the loop point matches.
    const drift = 0.7 + 0.3 * Math.sin((2 * Math.PI * 3 * i) / n);
    x[i] = (r() * 2 - 1) * drift;
  }
  airy(x, sr);
  // Crossfade the tail into the head so the loop doesn't click.
  const f = Math.round(sr * 0.05);
  for (let i = 0; i < f; i++) {
    const g = i / f;
    x[i] = x[i] * g + x[n - f + i] * (1 - g);
  }
  return normalise(x.slice(0, n - f), 1);
}

/** A small glassy chime for the lights coming up. Partials all above 2.4 kHz. Peak 1. */
export function chime(sr: number, seconds = 2.4): Float32Array {
  const n = Math.round(sr * seconds);
  const x = new Float32Array(n);
  const partials: Array<[number, number, number]> = [
    [2637, 1, 1.6],
    [3951, 0.45, 1.1],
    [5274, 0.25, 0.7],
  ];
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / 0.008);
    let s = 0;
    for (const [hz, amp, decay] of partials) s += amp * Math.sin(2 * Math.PI * hz * t) * Math.exp((-t / decay) * 2.2);
    x[i] = s * attack;
  }
  airy(x, sr);
  return normalise(x, 1);
}
