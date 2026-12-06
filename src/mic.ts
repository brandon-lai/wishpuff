/**
 * The microphone path: one tap starts audio, asks for the mic with every
 * voice-processing feature turned off, and feeds an AnalyserNode into the
 * shared detector about 60 times a second.
 *
 * Nothing here records. Each frame is read into one reusable buffer, turned
 * into a handful of numbers, and overwritten by the next frame.
 */
import { BreathDetector, type DetectorFrame, type DetectorParams } from './detector/detector.ts';

export type MicFailure =
  /** No getUserMedia at all: in-app browser, old browser or insecure page. */
  | 'unsupported'
  /** Refused at the prompt. */
  | 'denied'
  /** Refused with no prompt shown: blocked by the app, the OS or a policy. */
  | 'blocked'
  /** No input device. */
  | 'nomic'
  | 'error';

export interface MicInfo {
  label: string;
  sampleRate: number;
  settings: MediaTrackSettings;
  requested: MediaTrackConstraints;
  audioSession: string;
  baseLatency: number | null;
}

export interface MicHandle {
  ctx: AudioContext;
  detector: BreathDetector;
  info: MicInfo;
  stop(): void;
}

export const FFT_SIZE = 2048;

export const REQUESTED: MediaTrackConstraints & Record<string, unknown> = {
  echoCancellation: false,
  noiseSuppression: false,
  autoGainControl: false,
  channelCount: 1,
};

let sharedCtx: AudioContext | null = null;

/**
 * Create or resume the AudioContext. Call this synchronously inside the tap
 * handler: iOS Safari only lets audio start from a user gesture, and a
 * context created after an await has already lost the gesture.
 */
export function unlockAudio(): AudioContext {
  const AC: typeof AudioContext = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!sharedCtx || sharedCtx.state === 'closed') sharedCtx = new AC({ latencyHint: 'interactive' });
  if (sharedCtx.state !== 'running') void sharedCtx.resume();
  // Safari's Audio Session API: declare up front that this page plays and
  // records, so iOS doesn't switch the session category (and duck or reroute
  // page audio) the moment the mic opens.
  const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
  if (session) {
    try {
      session.type = 'play-and-record';
    } catch {
      /* older WebKit: read-only */
    }
  }
  return sharedCtx;
}

export interface StartOptions {
  params?: Partial<DetectorParams>;
  onFrame: (f: DetectorFrame, spectrum: Float32Array) => void;
  /** Override the request (only /lab's ?processing test uses this). */
  constraints?: MediaTrackConstraints;
}

/**
 * Ask for the mic and start the frame loop. `unlockAudio()` must already have
 * run inside the same tap.
 */
export async function startMic(ctx: AudioContext, opts: StartOptions): Promise<MicHandle | MicFailure> {
  if (!navigator.mediaDevices?.getUserMedia) return 'unsupported';
  const supported = navigator.mediaDevices.getSupportedConstraints?.() ?? {};
  const requested: MediaTrackConstraints & Record<string, unknown> = { ...REQUESTED, ...opts.constraints };
  if ('voiceIsolation' in supported) requested.voiceIsolation = false;
  const asked = performance.now();
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: requested, video: false });
  } catch (e) {
    const name = (e as DOMException)?.name;
    if (name === 'NotFoundError' || name === 'OverconstrainedError' || name === 'NotReadableError') return 'nomic';
    if (name === 'NotAllowedError' || name === 'SecurityError') {
      // A refusal faster than any person can read a prompt means there was
      // no prompt: the browser, app or OS blocked it.
      return performance.now() - asked < 250 ? 'blocked' : 'denied';
    }
    return 'error';
  }
  if (ctx.state !== 'running') await ctx.resume().catch(() => undefined);
  const track = stream.getAudioTracks()[0];
  const src = ctx.createMediaStreamSource(stream);
  const an = ctx.createAnalyser();
  an.fftSize = FFT_SIZE;
  // Raw frames: the detector does its own smoothing, and the offline
  // harness scores with the same setting.
  an.smoothingTimeConstant = 0;
  an.minDecibels = -140;
  an.maxDecibels = 0;
  src.connect(an);
  const detector = new BreathDetector(ctx.sampleRate, FFT_SIZE, opts.params);
  const buf = new Float32Array(an.frequencyBinCount);
  let raf = 0;
  let last = performance.now();
  let stopped = false;
  const loop = (now: number) => {
    if (stopped) return;
    // A hidden tab stops rAF; don't feed the detector one giant step after.
    const dt = Math.min(100, Math.max(1, now - last));
    last = now;
    an.getFloatFrequencyData(buf);
    opts.onFrame(detector.process(buf, dt), buf);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
  return {
    ctx,
    detector,
    info: {
      label: track?.label ?? '',
      sampleRate: ctx.sampleRate,
      settings: track?.getSettings?.() ?? {},
      requested,
      audioSession: session ? session.type : 'not supported',
      baseLatency: typeof ctx.baseLatency === 'number' ? ctx.baseLatency : null,
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
      src.disconnect();
      for (const t of stream.getTracks()) t.stop();
    },
  };
}
