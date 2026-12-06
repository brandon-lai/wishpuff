import { describe, expect, it } from 'vitest';
import { BreathDetector } from '../src/detector/detector.ts';
import { Spectrum } from '../src/detector/spectrum.ts';

const SR = 48000;
const FFT = 2048;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function feed(det: BreathDetector, x: Float32Array) {
  const spec = new Spectrum(FFT, 0);
  const hop = SR / 60;
  const frames = [];
  for (let end = hop; end <= x.length; end += hop) frames.push(det.process(spec.frame(x, Math.round(end)), 1000 / 60));
  return frames;
}

/** Quiet noise, then `make` from 1.5 s to 3 s, then quiet again. */
function scene(make: (i: number, r: () => number) => number) {
  const r = rng(7);
  const x = new Float32Array(SR * 4);
  let lp = 0;
  for (let i = 0; i < x.length; i++) {
    x[i] = (r() * 2 - 1) * 1e-4;
    if (i > SR * 1.5 && i < SR * 3) {
      lp = 0.97 * lp + 0.03 * make(i, r);
      x[i] += lp;
    }
  }
  return x;
}

describe('Spectrum (AnalyserNode equivalent)', () => {
  it('puts a sine in its bin at 20*log10(A * 0.21), the Blackman coherent gain over 2', () => {
    const k = 40;
    const f = (k * SR) / FFT;
    const x = new Float32Array(FFT);
    for (let i = 0; i < FFT; i++) x[i] = 0.5 * Math.sin((2 * Math.PI * f * i) / SR);
    const out = new Spectrum(FFT, 0).frame(x, FFT);
    let best = 0;
    for (let i = 1; i < out.length; i++) if (out[i] > out[best]) best = i;
    expect(best).toBe(k);
    expect(out[k]).toBeCloseTo(20 * Math.log10(0.5 * 0.21), 1);
  });
});

describe('BreathDetector', () => {
  it('calibrates for one second, then starts a breath on loud low noise after about 100 ms', () => {
    const det = new BreathDetector(SR, FFT);
    const frames = feed(det, scene((_, r) => (r() * 2 - 1) * 2));
    expect(frames.slice(0, 59).every((f) => f.state === 'calibrating')).toBe(true);
    const onset = frames.find((f) => f.onset)!;
    expect(onset).toBeTruthy();
    expect(onset.t).toBeGreaterThan(1500);
    expect(onset.t).toBeLessThan(1500 + 250);
    expect(Math.max(...frames.map((f) => f.wind))).toBeGreaterThan(0.5);
  });

  it('ignores a loud harmonic tone (a sung note)', () => {
    const det = new BreathDetector(SR, FFT);
    const f0 = 220;
    const frames = feed(
      det,
      scene((i) => {
        let s = 0;
        for (let h = 1; h <= 8; h++) s += Math.sin((2 * Math.PI * f0 * h * i) / SR) / h;
        return s * 3;
      }),
    );
    expect(frames.some((f) => f.breathing)).toBe(false);
  });

  it('ignores a click shorter than the onset run', () => {
    const det = new BreathDetector(SR, FFT);
    const x = scene(() => 0);
    const r = rng(3);
    for (let i = SR * 2; i < SR * 2 + SR * 0.03; i++) x[i] += (r() * 2 - 1) * 0.8;
    expect(feed(det, x).some((f) => f.breathing)).toBe(false);
  });

  it('raises the loudness bar while the app plays its own sound', () => {
    const quiet = scene((_, r) => (r() * 2 - 1) * 0.02);
    const a = new BreathDetector(SR, FFT);
    const b = new BreathDetector(SR, FFT);
    const fa = feed(a, quiet);
    b.setAppSound(1);
    const fb = feed(b, quiet);
    const sum = (fs: { wind: number }[]) => fs.reduce((s, f) => s + f.wind, 0);
    expect(sum(fb)).toBeLessThan(sum(fa));
  });
});
