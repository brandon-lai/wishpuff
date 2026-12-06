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

export class Spectrum {
  readonly fftSize: number;
  readonly smoothing: number;
  private readonly win: Float64Array;
  private readonly re: Float64Array;
  private readonly im: Float64Array;
  private readonly rev: Uint32Array;
  private readonly cos: Float64Array;
  private readonly sin: Float64Array;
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
    this.cos = new Float64Array(N / 2);
    this.sin = new Float64Array(N / 2);
    for (let k = 0; k < N / 2; k++) {
      this.cos[k] = Math.cos((-2 * Math.PI * k) / N);
      this.sin[k] = Math.sin((-2 * Math.PI * k) / N);
    }
    this.rev = new Uint32Array(N);
    const bits = Math.log2(N);
    for (let i = 0; i < N; i++) {
      let r = 0;
      for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b);
      this.rev[i] = r;
    }
  }

  /** Compute dB bins from the fftSize samples ending at `end` (exclusive). */
  frame(samples: Float32Array, end: number): Float32Array {
    const N = this.fftSize;
    const { re, im, win, rev } = this;
    const start = end - N;
    for (let i = 0; i < N; i++) {
      const s = start + i;
      const v = s >= 0 && s < samples.length ? samples[s] : 0;
      re[rev[i]] = v * win[i];
      im[rev[i]] = 0;
    }
    for (let size = 2; size <= N; size <<= 1) {
      const half = size >> 1;
      const stride = N / size;
      for (let i = 0; i < N; i += size) {
        for (let j = 0; j < half; j++) {
          const wr = this.cos[j * stride];
          const wi = this.sin[j * stride];
          const a = i + j;
          const b = a + half;
          const tr = wr * re[b] - wi * im[b];
          const ti = wr * im[b] + wi * re[b];
          re[b] = re[a] - tr;
          im[b] = im[a] - ti;
          re[a] += tr;
          im[a] += ti;
        }
      }
    }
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
