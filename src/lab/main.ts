import '../styles/base.css';
import './lab.css';
import { DEFAULT_PARAMS, type DetectorFrame, type DetectorParams } from '../detector/detector.ts';
import { startMic, unlockAudio, type MicHandle } from '../mic.ts';
import { detectPlatform } from '../platform.ts';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const platform = detectPlatform();

const SLIDERS: Array<{ key: keyof DetectorParams; label: string; min: number; max: number; step: number }> = [
  { key: 'minRiseDb', label: 'Loud: dB above floor', min: 4, max: 30, step: 1 },
  { key: 'minLowHighDb', label: 'Low: low minus hiss, dB', min: -10, max: 30, step: 1 },
  { key: 'minFlatness', label: 'Noisy: flatness', min: 0, max: 0.8, step: 0.01 },
  { key: 'minShape', label: 'Shaped: breath-likeness', min: 0, max: 0.95, step: 0.01 },
  { key: 'vetoPromDb', label: 'Unvoiced: veto at prominence, dB', min: 6, max: 40, step: 1 },
  { key: 'onsetMs', label: 'Breath starts after, ms', min: 16, max: 400, step: 4 },
  { key: 'rangeDb', label: 'Full strength at, dB over the reference', min: 6, max: 48, step: 1 },
  { key: 'windRefDb', label: 'Strength reference, dB', min: -100, max: -40, step: 1 },
];

interface Breath {
  at: number;
  ms: number;
  peak: number;
  peakRise: number;
}

let mic: MicHandle | null = null;
const breaths: Breath[] = [];
let current: Breath | null = null;
let last: DetectorFrame | null = null;
let peakWind = 0;
let frames = 0;
let started = 0;
const params: DetectorParams = { ...DEFAULT_PARAMS };

function fmt(n: number, d = 1): string {
  return Number.isFinite(n) ? n.toFixed(d) : '–';
}

function buildSliders(): void {
  const host = $('sliders');
  for (const s of SLIDERS) {
    const id = `s-${s.key}`;
    const wrap = document.createElement('div');
    wrap.className = 'slider';
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = s.label;
    const out = document.createElement('output');
    out.htmlFor.add(id);
    out.textContent = String(params[s.key]);
    const input = document.createElement('input');
    input.type = 'range';
    input.id = id;
    input.min = String(s.min);
    input.max = String(s.max);
    input.step = String(s.step);
    input.value = String(params[s.key]);
    input.addEventListener('input', () => {
      (params[s.key] as number) = Number(input.value);
      out.textContent = input.value;
      mic?.detector.set({ [s.key]: Number(input.value) });
      paintThresholds();
    });
    wrap.append(label, out, input);
    host.append(wrap);
  }
  paintThresholds();
}

function paintThresholds(): void {
  $('t-rise').textContent = String(params.minRiseDb);
  $('t-lh').textContent = String(params.minLowHighDb);
  $('t-flat').textContent = String(params.minFlatness);
  $('t-shape').textContent = String(params.minShape);
  $('t-prom').textContent = String(params.vetoPromDb);
}

function paintEnv(): void {
  if (!mic) return;
  const dl = $('env');
  dl.replaceChildren();
  const s = mic.info.settings as Record<string, unknown>;
  const rows: Array<[string, string]> = [
    ['Browser', `${platform.browser}${platform.inApp ? ` inside ${platform.inApp}` : ''}`],
    ['Microphone', mic.info.label || '(no label)'],
    ['Sample rate', `${mic.info.sampleRate} Hz`],
    ['Echo cancellation', `asked off, got ${String(s.echoCancellation ?? 'not reported')}`],
    ['Noise suppression', `asked off, got ${String(s.noiseSuppression ?? 'not reported')}`],
    ['Auto gain', `asked off, got ${String(s.autoGainControl ?? 'not reported')}`],
    ['Voice isolation', 'voiceIsolation' in mic.info.requested ? `asked off, got ${String(s.voiceIsolation ?? 'not reported')}` : 'not supported'],
    ['Channels', String(s.channelCount ?? 'not reported')],
    ['Track sample rate', s.sampleRate ? `${String(s.sampleRate)} Hz` : 'not reported'],
    ['Audio session', mic.info.audioSession],
    ['Base latency', mic.info.baseLatency === null ? 'not reported' : `${(mic.info.baseLatency * 1000).toFixed(1)} ms`],
    ['User agent', navigator.userAgent],
  ];
  for (const [k, v] of rows) {
    const dt = document.createElement('dt');
    dt.textContent = k;
    const dd = document.createElement('dd');
    dd.textContent = v;
    dl.append(dt, dd);
  }
}

function paintBreaths(): void {
  const ol = $('breaths');
  ol.replaceChildren();
  if (!breaths.length) {
    const li = document.createElement('li');
    li.className = 'breaths__empty';
    li.textContent = 'None yet. Blow toward the bottom edge of your phone.';
    ol.append(li);
    return;
  }
  for (const b of breaths.slice(-8)) {
    const li = document.createElement('li');
    li.textContent = `${(b.at / 1000).toFixed(1)} s: lasted ${b.ms} ms, peak wind ${b.peak.toFixed(2)}, ${b.peakRise.toFixed(0)} dB over the floor`;
    ol.append(li);
  }
}

const canvas = $<HTMLCanvasElement>('spectrum');
const g = canvas.getContext('2d')!;
const css = getComputedStyle(document.documentElement);
const col = {
  bg: css.getPropertyValue('--surface').trim(),
  line: css.getPropertyValue('--muted-foreground').trim(),
  low: css.getPropertyValue('--flame-500').trim(),
  floor: css.getPropertyValue('--subtle-foreground').trim(),
};

function drawSpectrum(db: Float32Array, f: DetectorFrame): void {
  const w = canvas.width;
  const h = canvas.height;
  g.fillStyle = col.bg;
  g.fillRect(0, 0, w, h);
  const sr = mic!.info.sampleRate;
  const binHz = sr / (db.length * 2);
  const maxBin = Math.min(db.length, Math.round(8000 / binHz));
  const y = (d: number) => h - ((Math.max(-130, Math.min(-10, d)) + 130) / 120) * h;
  g.fillStyle = col.low;
  g.globalAlpha = 0.18;
  g.fillRect((80 / binHz / maxBin) * w, 0, ((1000 - 80) / binHz / maxBin) * w, h);
  g.globalAlpha = 1;
  g.strokeStyle = col.floor;
  g.setLineDash([4, 4]);
  g.beginPath();
  g.moveTo(0, y(f.floorDb));
  g.lineTo(w, y(f.floorDb));
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = col.line;
  g.beginPath();
  for (let i = 1; i < maxBin; i++) {
    const x = (i / maxBin) * w;
    if (i === 1) g.moveTo(x, y(db[i]));
    else g.lineTo(x, y(db[i]));
  }
  g.stroke();
}

// ?log keeps a per-frame list of numbers in memory for the browser-path
// tests (tools/chrome). Numbers only; it never leaves the page.
const log: Array<Record<string, number | boolean>> | null = new URLSearchParams(location.search).has('log') ? [] : null;

function onFrame(f: DetectorFrame, db: Float32Array): void {
  frames++;
  log?.push({ t: f.t, wind: f.wind, onset: f.onset, breathing: f.breathing, lowDb: f.lowDb, highDb: f.highDb, flatness: f.flatness, shape: f.shape, floorDb: f.floorDb, cal: f.state === 'calibrating' });
  last = f;
  if (f.onset) current = { at: f.t, ms: 0, peak: 0, peakRise: 0 };
  if (current) {
    if (f.breathing) {
      current.ms = Math.round(f.t - current.at + params.onsetMs);
      current.peak = Math.max(current.peak, f.wind);
      current.peakRise = Math.max(current.peakRise, f.riseDb);
    } else {
      breaths.push(current);
      current = null;
      paintBreaths();
    }
  }
  peakWind = Math.max(peakWind * 0.995, f.wind);
  $('wind-val').textContent = f.wind.toFixed(2);
  $('wind-bar').style.transform = `scaleX(${f.wind})`;
  $('wind-peak').style.transform = `translateX(${peakWind * 100}%)`;
  const light = $('light');
  light.dataset.on = String(f.breathing);
  light.dataset.state = f.state;
  light.setAttribute('aria-label', `Breath: ${f.breathing ? 'yes' : 'no'}`);
  $('state').textContent = f.state === 'calibrating' ? 'calibrating, stay quiet' : f.state;
  $('floor').textContent = fmt(f.floorDb);
  $('too-loud').hidden = !f.tooLoud;
  if (f.state !== 'calibrating') {
    $('f-rise').textContent = fmt(f.riseDb);
    $('f-lh').textContent = fmt(f.lowHighDb);
    $('f-flat').textContent = fmt(f.flatness, 2);
    $('f-low').textContent = fmt(f.lowDb);
    $('f-high').textContent = fmt(f.highDb);
    $('p-loud').textContent = f.pass.loud ? 'yes' : 'no';
    $('p-low').textContent = f.pass.low ? 'yes' : 'no';
    $('p-noisy').textContent = f.pass.noisy ? 'yes' : 'no';
    $('f-shape').textContent = fmt(f.shapeSmooth, 2);
    $('p-shape').textContent = f.pass.shaped ? 'yes' : 'no';
    $('f-prom').textContent = fmt(f.prominenceDb);
    $('p-prom').textContent = f.pass.unvoiced ? 'yes' : 'no';
  }
  drawSpectrum(db, f);
}

function readings(): string {
  const s = (mic?.info.settings ?? {}) as Record<string, unknown>;
  const fps = frames / Math.max(0.001, (performance.now() - started) / 1000);
  const lines = [
    `Wishpuff lab readings (numbers only, no audio)`,
    `browser: ${platform.browser}${platform.inApp ? ` in ${platform.inApp}` : ''}; ${navigator.userAgent}`,
    `mic: ${mic?.info.label || '?'}; sampleRate ${mic?.info.sampleRate}; frames/s ${fps.toFixed(0)}; audioSession ${mic?.info.audioSession}`,
    `applied: echoCancellation=${String(s.echoCancellation)} noiseSuppression=${String(s.noiseSuppression)} autoGainControl=${String(s.autoGainControl)} voiceIsolation=${String(s.voiceIsolation)} channelCount=${String(s.channelCount)}`,
    `floor: ${fmt(last?.floorDb ?? NaN)} dB; tooLoud=${String(last?.tooLoud)}`,
    `thresholds: rise>=${params.minRiseDb} lowHigh>=${params.minLowHighDb} flat>=${params.minFlatness} shape>=${params.minShape} veto>=${params.vetoPromDb}dB/${params.vetoMs}ms onset=${params.onsetMs}ms range=${params.rangeDb} ref=${params.windRefDb}`,
    `now: rise ${fmt(last?.riseDb ?? NaN)} lowHigh ${fmt(last?.lowHighDb ?? NaN)} flat ${fmt(last?.flatness ?? NaN, 2)} shape ${fmt(last?.shapeSmooth ?? NaN, 2)} prom ${fmt(last?.prominenceDb ?? NaN)} wind ${fmt(last?.wind ?? NaN, 2)}`,
    `breaths (${breaths.length}):`,
    ...breaths.slice(-12).map((b) => `  ${(b.at / 1000).toFixed(1)}s ${b.ms}ms peak ${b.peak.toFixed(2)} rise ${b.peakRise.toFixed(0)}dB`),
  ];
  return lines.join('\n');
}

async function copyReadings(): Promise<void> {
  const text = readings();
  const status = $('copy-status');
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste it into a message.';
  } catch {
    // Clipboard blocked (some in-app browsers): show the text to select.
    const pre = document.createElement('pre');
    pre.className = 'lab__pre';
    pre.textContent = text;
    status.replaceChildren('Copying is blocked here. Select this text instead:', pre);
  }
}

function fail(kind: string): void {
  $('start-panel').hidden = true;
  $('fail').hidden = false;
  const msg: Record<string, [string, string]> = {
    unsupported: ['This browser can’t use the microphone', platform.inApp ? `You’re inside ${platform.inApp}. Open this page in Safari or Chrome.` : 'Open this page in Safari or Chrome.'],
    denied: ['Microphone not allowed', 'Allow the microphone for this site in your browser settings, then reload.'],
    blocked: ['The microphone is blocked', platform.inApp ? `${platform.inApp} blocked it without asking. Open this page in Safari or Chrome.` : 'The browser refused without asking. Check site settings, then reload.'],
    nomic: ['No microphone found', 'Plug one in or try a phone.'],
    error: ['The microphone didn’t start', 'Reload and try again.'],
  };
  const [t, b] = msg[kind] ?? msg.error;
  $('fail-title').textContent = t;
  $('fail-body').textContent = b;
}

$('start').addEventListener('click', async () => {
  const btn = $<HTMLButtonElement>('start');
  // Inside the tap, before any await.
  const ctx = unlockAudio();
  btn.setAttribute('aria-busy', 'true');
  btn.textContent = 'Starting…';
  // ?processing asks for the browser's own voice processing, to measure how
  // much breath survives a browser that ignores "processing off".
  const constraints = new URLSearchParams(location.search).has('processing')
    ? { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    : undefined;
  const r = await startMic(ctx, { params, onFrame, constraints });
  btn.removeAttribute('aria-busy');
  if (typeof r === 'string') return fail(r);
  mic = r;
  started = performance.now();
  (window as unknown as { __lab: unknown }).__lab = { get last() { return last; }, breaths, info: r.info, readings, log, ctxTime: () => r.ctx.currentTime };
  $('start-panel').hidden = true;
  $('live').hidden = false;
  paintEnv();
});

$('recal').addEventListener('click', () => {
  mic?.detector.reset();
  breaths.length = 0;
  current = null;
  paintBreaths();
});
$('reset-peaks').addEventListener('click', () => {
  breaths.length = 0;
  paintBreaths();
});
$('copy').addEventListener('click', () => void copyReadings());

buildSliders();
if (!platform.hasMediaDevices) $('start-note').textContent = platform.inApp ? `You’re inside ${platform.inApp}, which may block the microphone. If nothing happens, open this page in Safari or Chrome.` : 'This browser has no microphone access here.';
