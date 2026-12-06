/**
 * The app's own sounds, kept out of the detector's way (the self-feedback
 * trap): every sound is high-passed above 2.4 kHz, far above the 80 Hz to
 * 1 kHz band the detector listens to; they play quietly; nothing plays
 * during calibration; and while a sound plays the detector is told
 * (setAppSound), which raises its wind reference for that moment.
 */
import { chime, roomTone, whoosh } from './synth.ts';
import type { BreathDetector } from '../detector/detector.ts';

export class Sounds {
  private ctx: AudioContext;
  private out: GainNode;
  private tone: AudioBufferSourceNode | null = null;
  private detector: BreathDetector | null = null;
  private playing = 0;
  private cache = new Map<string, AudioBuffer>();

  constructor(ctx: AudioContext) {
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = 1;
    this.out.connect(ctx.destination);
  }

  setDetector(d: BreathDetector | null): void {
    this.detector = d;
  }

  private buffer(key: string, make: (sr: number) => Float32Array): AudioBuffer {
    let b = this.cache.get(key);
    if (!b) {
      const data = make(this.ctx.sampleRate);
      b = this.ctx.createBuffer(1, data.length, this.ctx.sampleRate);
      b.getChannelData(0).set(data);
      this.cache.set(key, b);
    }
    return b;
  }

  /** Room tone, very quiet, looping. Start only after calibration. */
  startRoom(): void {
    if (this.tone) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer('room', (sr) => roomTone(sr));
    src.loop = true;
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.gain.setTargetAtTime(0.15, this.ctx.currentTime, 1.2);
    src.connect(g).connect(this.out);
    src.start();
    this.tone = src;
  }

  stopRoom(): void {
    this.tone?.stop();
    this.tone = null;
  }

  private play(key: string, make: (sr: number) => Float32Array, gain: number): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer(key, make);
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(g).connect(this.out);
    this.playing++;
    this.detector?.setAppSound(1);
    src.onended = () => {
      this.playing--;
      if (this.playing <= 0) this.detector?.setAppSound(0);
    };
    src.start();
  }

  chime(): void {
    this.play('chime', (sr) => chime(sr), 0.35);
  }

  whoosh(seed = 1): void {
    this.play(`whoosh${seed % 4}`, (sr) => whoosh(sr, 0.9, seed % 4), 0.5);
  }
}
