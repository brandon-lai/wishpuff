/**
 * An AnalyserNode in plain TypeScript, for scoring recordings offline.
 *
 * Follows the Web Audio spec's "Computing the frequency data": take the most
 * recent fftSize samples, apply a Blackman window (alpha 0.16), FFT, scale the
 * magnitude by 1/fftSize, smooth over time with smoothingTimeConstant, and
 * convert to dB with 20*log10. Wishpuff runs the analyser with
 * smoothingTimeConstant 0, so every frame is raw and frames don't depend on
 * the exact moment the browser happened to read the previous one.
 */

import { FFT } from './fft.ts';

export class Spectrum {
  readonly fftSize: number;
  readonly smoothing: number;
  private readonly win: Float64Array;
  private readonly re: Float64Array;
  private readonly im: Float64Array;
  private readonly fft: FFT;
  private readonly prev: Float64Array;
  readonly out: Float32Array;

  constructor(fftSize = 2048, smoothing = 0) {
    this.fftSize = fftSize;
    this.smoothing = smoothing;
    const N = fftSize;
    const a = 0.16;
    const a0 = (1 - a) / 2;
    const a1 = 0.5;
    const a2 = a / 2;
    this.win = new Float64Array(N);
    for (let n = 0; n < N; n++) {
      this.win[n] = a0 - a1 * Math.cos((2 * Math.PI * n) / N) + a2 * Math.cos((4 * Math.PI * n) / N);
    }
    this.re = new Float64Array(N);
    this.im = new Float64Array(N);
    this.prev = new Float64Array(N / 2);
    this.out = new Float32Array(N / 2);
    this.fft = new FFT(N);
  }

  /** Compute dB bins from the fftSize samples ending at `end` (exclusive). */
  frame(samples: Float32Array, end: number): Float32Array {
    const N = this.fftSize;
    const { re, im, win } = this;
    const rev = this.fft.rev;
    const start = end - N;
    for (let i = 0; i < N; i++) {
      const s = start + i;
      const v = s >= 0 && s < samples.length ? samples[s] : 0;
      re[rev[i]] = v * win[i];
      im[rev[i]] = 0;
    }
    this.fft.run(re, im);
    const tau = this.smoothing;
    for (let k = 0; k < N / 2; k++) {
      const mag = Math.hypot(re[k], im[k]) / N;
      const sm = tau * this.prev[k] + (1 - tau) * mag;
      this.prev[k] = sm;
      this.out[k] = sm > 0 ? 20 * Math.log10(sm) : -Infinity;
    }
    return this.out;
  }
}
