/** Run the shipping detector over a decoded signal, the way the browser does. */
import { BreathDetector, type DetectorParams } from '../../src/detector/detector.ts';
import { stepMeter, MIN_RESISTANCE } from '../../src/detector/meter.ts';
import { Spectrum } from '../../src/detector/spectrum.ts';
import { SR } from './audio.ts';

export const FFT = 2048;
export const FPS = 60;

export interface RunFrame {
  t: number;
  wind: number;
  breathing: boolean;
  onset: boolean;
  lowDb: number;
  highDb: number;
  flatness: number;
  riseDb: number;
  floorDb: number;
  breathFrame: boolean;
}

export interface Run {
  frames: RunFrame[];
  onsets: number[];
  /** Highest candle meter reached at the easiest candle, with its time. */
  meterPeak: number;
  meterKillAt: number | null;
  floorDb: number;
  tooLoud: boolean;
}

export function run(x: Float32Array, params: Partial<DetectorParams> = {}, opts: { appSound?: (t: number) => number } = {}): Run {
  const spec = new Spectrum(FFT, 0);
  const det = new BreathDetector(SR, FFT, params);
  const hop = SR / FPS;
  const dt = 1000 / FPS;
  const frames: RunFrame[] = [];
  const onsets: number[] = [];
  let meter = 0;
  let meterPeak = 0;
  let meterKillAt: number | null = null;
  let tooLoud = false;
  for (let end = hop; end <= x.length; end += hop) {
    const t = end / SR;
    if (opts.appSound) det.setAppSound(opts.appSound(t));
    const f = det.process(spec.frame(x, Math.round(end)), dt);
    if (f.state === 'calibrating') continue;
    tooLoud = tooLoud || f.tooLoud;
    if (f.onset) onsets.push(t);
    meter = stepMeter(meter, f.wind, 1, dt / 1000);
    if (meter > meterPeak) meterPeak = meter;
    if (meterKillAt === null && meter >= MIN_RESISTANCE) meterKillAt = t;
    frames.push({
      t,
      wind: f.wind,
      breathing: f.breathing,
      onset: f.onset,
      lowDb: f.lowDb,
      highDb: f.highDb,
      flatness: f.flatness,
      riseDb: f.riseDb,
      floorDb: f.floorDb,
      breathFrame: f.breathFrame,
    });
  }
  return { frames, onsets, meterPeak, meterKillAt, floorDb: det.floorDb, tooLoud };
}
