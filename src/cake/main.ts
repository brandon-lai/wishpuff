/**
 * The recipient: a cake in a dark room. One tap starts audio and asks for the
 * mic; a second of silence measures the room; then blowing puts the candles
 * out, nearest the bottom of the screen first. Without a mic, press and hold.
 */
import '../styles/base.css';
import '../styles/scene.css';
import { decode, type Cake } from '../link.ts';
import { detectPlatform, chromeIntent, cantHear, desktopHow, inHomeBrowser } from '../platform.ts';
import { startMic, unlockAudio, type MicHandle } from '../mic.ts';
import { CakeScene, hasWebGL } from '../scene/cake-scene.ts';
import { CandleSim, layout } from './sim.ts';
import { HoldWind } from './hold.ts';
import { Sounds } from '../audio/player.ts';
import { track } from '../track.ts';
import { keepFocus, panelSpeech } from '../panels.ts';

type State = 'start' | 'asking' | 'listening' | 'blow' | 'hold' | 'inapp' | 'done' | 'broken';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const body = document.body;
const live = $('live');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const platform = detectPlatform();
const NO_BREATH_HINT_MS = 20000;
const DARK_BEAT_MS = 1000;
const LIGHTS_UP_MS = reduced ? 2200 : 1400;

let state: State = 'start';
let mic: MicHandle | null = null;
let sounds: Sounds | null = null;
let micWind = 0;
let listeningSince = 0;
let sawBreath = false;
let startedAt = 0;
let fallbackUsed = false;
let micKnownBad = false;
const hold = new HoldWind();

/** Debug and test state, read by the CDP proxy tests. Holds no audio. */
interface Debug {
  state: State;
  lit: number;
  total: number;
  events: { t: number; type: string; detail?: unknown }[];
  outOrder: number[];
  wind: number;
  tier: string;
  frameMs: () => number;
  startedAt: number;
  /** Candle depth and out-time, to check front-first order. */
  candles: () => { z: number; outAt: number }[];
}
const debug: Debug = {
  state,
  lit: 0,
  total: 0,
  events: [],
  outOrder: [],
  wind: 0,
  tier: 'none',
  frameMs: () => 0,
  startedAt: 0,
  candles: () => [],
};
(window as unknown as { __cake: Debug }).__cake = debug;
const log = (type: string, detail?: unknown) => debug.events.push({ t: performance.now(), type, detail });

// Panels whose words are already spoken some other way: the first screen is
// the page itself, and the ending has its own announcement.
const QUIET_PANELS = new Set<string>(['start', 'done', 'broken']);
let firstShow = true;

function show(next: State): void {
  state = next;
  debug.state = next;
  body.dataset.state = next;
  let panel: HTMLElement | null = null;
  for (const p of document.querySelectorAll<HTMLElement>('[data-panel]')) {
    p.hidden = p.dataset.panel !== next;
    if (!p.hidden) panel = p;
  }
  if (panel) {
    if (!firstShow && !QUIET_PANELS.has(next)) announce(panelSpeech(panel), true);
    if (!firstShow) keepFocus(panel);
  }
  firstShow = false;
  log('state', next);
}

/** Show or hide a line inside the current panel, and say it when it appears. */
const revealed = new Set<string>();
function reveal(id: string, on: boolean): void {
  const el = $(id);
  // Each line is spoken once a page: a noise floor hovering at the
  // threshold would otherwise repeat it.
  if (on && el.hidden && !revealed.has(id)) {
    revealed.add(id);
    announce((el.textContent ?? '').replace(/\s+/g, ' ').trim());
  }
  el.hidden = !on;
}

let pending = '';
let pendingTimer = 0;
function announce(text: string, supersede = false): void {
  // Two lines in the same moment are joined, so the second doesn't replace
  // the first before it's read; a new panel supersedes whatever was pending.
  pending = pending && !supersede ? `${pending} ${text}` : text;
  live.textContent = '';
  clearTimeout(pendingTimer);
  // A fresh text node after a tick, so repeated messages are re-read.
  pendingTimer = window.setTimeout(() => {
    live.textContent = pending;
    pending = '';
  }, 30);
}

// --- The cake -----------------------------------------------------------

const decoded = decode(location.search, location.hash);
if (!decoded.ok) {
  body.dataset.broken = '';
  document.title = 'This cake didn’t arrive · Wishpuff';
  show('broken');
  $('foot').hidden = false;
  throw new Error('stop: broken link'); // nothing else on this page applies
}
const cake: Cake = decoded.cake;
document.title = `A birthday cake for ${cake.name} · Wishpuff`;
$('title').textContent = `A birthday cake for ${cake.name}`;
{
  // "Happy birthday," stays on one line, so a wrap puts the name on its own.
  const lead = document.createElement('span');
  lead.className = 'nowrap';
  lead.textContent = 'Happy birthday,';
  $('wish').replaceChildren(lead, ` ${cake.name}`);
}
$('wish').dir = 'auto';
if (cake.note) {
  const n = $('note');
  n.textContent = cake.note;
  n.dir = 'auto';
  n.hidden = false;
}
track('cake_opened');

interface Stage {
  sim: CandleSim;
  wind: number;
  live: boolean;
  room: number;
  /** Raise the cake to make room for the wish under it (portrait only). */
  lifted: boolean;
  onOut: ((indices: number[], allOut: boolean) => void) | null;
  relight(): void;
  start(): void;
}

/** Without WebGL: a still of the cake and a text count, same rules. */
class StillStage implements Stage {
  sim = new CandleSim(layout(cake.age, cake.candles), cake.age);
  wind = 0;
  live = false;
  room = 0;
  lifted = false;
  onOut: Stage['onOut'] = null;
  private last = 0;
  relight(): void {
    this.sim.relight();
  }
  start(): void {
    $('stage').hidden = true;
    $('still').hidden = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      if (this.live) {
        const out = this.sim.step(this.wind, dt);
        if (out.length) this.onOut?.(out, this.sim.lit === 0);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

let stage: Stage;
if (hasWebGL()) {
  const sc = new CakeScene($<HTMLCanvasElement>('stage'), cake, { framing: 'recipient', reducedMotion: reduced });
  stage = sc;
  debug.tier = sc.quality.tier;
  debug.frameMs = () => {
    const s = [...sc.frameMs].sort((a, b) => a - b);
    return s.length ? s[s.length >> 1] : 0;
  };
  addEventListener('resize', () => sc.resize());
  (window as unknown as { __scene: CakeScene }).__scene = sc;
} else {
  stage = new StillStage();
  debug.tier = 'still';
}
debug.total = stage.sim.candles.length;
debug.candles = () => stage.sim.candles.map((c) => ({ z: c.z, outAt: c.outAt }));
debug.lit = stage.sim.lit;
stage.start();

const count = $('count');
function updateCount(): void {
  const lit = stage.sim.lit;
  debug.lit = lit;
  const total = stage.sim.candles.length;
  // The count only shows where there's no picture to count from.
  count.hidden = !(stage instanceof StillStage) || state === 'done';
  // No piped name on a still, so the line carries it.
  count.textContent = `For ${cake.name} · ${lit} of ${total} ${total === 1 ? 'candle' : 'candles'} still lit`;
}
updateCount();

let lastAnnounce = 0;
stage.onOut = (indices, allOut) => {
  for (const i of indices) debug.outOrder.push(i);
  log('out', { indices, lit: stage.sim.lit });
  updateCount();
  if (allOut) return finish();
  const now = performance.now();
  if (now - lastAnnounce > 1500) {
    lastAnnounce = now;
    announce(`${stage.sim.lit} ${stage.sim.lit === 1 ? 'candle' : 'candles'} still lit.`);
  }
};

// --- The ending -----------------------------------------------------------

function finish(): void {
  const firstTry = !fallbackUsed && performance.now() - startedAt < 15000;
  track('candles_out');
  if (firstTry) track('candles_out_first_try');
  log('all-out', { ms: performance.now() - startedAt });
  hold.cancel();
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate(80);
    } catch {
      /* not allowed here; skip silently */
    }
  }
  body.dataset.beat = 'dark';
  // The smoke curls up and the room stays dark for a beat; then the lights
  // come up with the wish. Reduced motion keeps the beat, slower and softer.
  setTimeout(() => {
    stopMic();
    log('lights-up');
    // Move the cake up while the room is still dark, so nobody sees it jump.
    stage.lifted = true;
    const t0 = performance.now();
    const rise = (now: number) => {
      const k = Math.min(1, (now - t0) / LIGHTS_UP_MS);
      stage.room = 1 - Math.pow(1 - k, 3);
      if (k < 1) requestAnimationFrame(rise);
    };
    requestAnimationFrame(rise);
    sounds?.chime();
    setTimeout(() => {
      delete body.dataset.beat;
      show('done');
      announce(`Happy birthday, ${cake.name}${cake.note ? `. ${cake.note}` : ''}`);
      log('message');
    }, LIGHTS_UP_MS * 0.45);
  }, DARK_BEAT_MS + 200);
}

$('relight').addEventListener('click', () => {
  track('relit');
  log('relight');
  stage.relight();
  stage.lifted = false;
  updateCount();
  if (micKnownBad || fallbackUsed) {
    show('hold');
    stage.live = true;
    startedAt = performance.now();
    return;
  }
  begin();
});
$('another').addEventListener('click', () => track('make_another'));

// --- Starting: one tap -------------------------------------------------------

function stopMic(): void {
  mic?.stop();
  mic = null;
  micWind = 0;
  sounds?.setDetector(null);
  sounds?.stopRoom();
}

async function begin(): Promise<void> {
  // Inside the tap: start audio before anything awaits.
  let ctx: AudioContext | null = null;
  try {
    ctx = unlockAudio();
    sounds ??= new Sounds(ctx);
  } catch {
    ctx = null;
  }
  startedAt = performance.now();
  debug.startedAt = startedAt;
  if (!ctx) return toHold('error');
  show('asking');
  const result = await startMic(ctx, {
    onFrame: (f) => {
      micWind = f.wind;
      if (f.state === 'calibrating') return;
      if (state === 'listening') toBlow();
      if (f.onset) {
        sawBreath = true;
        log('onset');
        $('stuck').hidden = true;
      }
      reveal('closer', f.tooLoud && !sawBreath);
      if (state === 'blow' && !sawBreath && performance.now() - listeningSince > NO_BREATH_HINT_MS) reveal('stuck', true);
    },
  });
  if (typeof result === 'string') {
    log('mic', result);
    // Only a known in-app browser gets "open it elsewhere": Safari itself also
    // refuses without a prompt when the site's mic is set to Deny, and telling
    // someone already in Safari to open Safari is a dead end.
    if ((result === 'unsupported' && !inHomeBrowser(platform)) || (result === 'blocked' && platform.inApp)) return toInApp(result);
    return toHold(result);
  }
  mic = result;
  micKnownBad = false;
  track('mic_allowed');
  log('mic', { label: result.info.label, settings: result.info.settings });
  sounds?.setDetector(result.detector);
  show('listening');
  listeningSince = performance.now();
}

function toBlow(): void {
  show('blow');
  sawBreath = false;
  listeningSince = performance.now();
  stage.live = true;
  $('stuck').hidden = true;
  if (!platform.mobile) {
    $('hint').textContent = 'Blow toward your screen.';
    $('arrow').dataset.into = '';
  }
  sounds?.startRoom();
}

// Outside iOS a refusal sticks: the browser won't ask again until the site's
// setting changes, so say where it is before offering to try again.
const MIC_SETTINGS = 'To blow for real, allow the microphone in this site’s settings, then tap Try the mic again.';

const HOLD_COPY: Record<string, [string, string]> = {
  denied: ['The mic is off. Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
  blocked: ['The mic is blocked. Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
  nomic: ['No microphone found. Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
  unsupported: ['This browser can’t use the mic. Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
  error: ['The mic didn’t start. Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
  choice: ['Press and hold anywhere to blow.', 'The longer you hold, the harder you blow.'],
};

function toHold(why: keyof typeof HOLD_COPY | string): void {
  if (why !== 'choice') {
    micKnownBad = true;
    track(why === 'denied' || why === 'blocked' ? 'mic_denied' : 'mic_unavailable');
  }
  fallbackUsed = true;
  track('fallback_used');
  stopMic();
  const [a, b] = HOLD_COPY[why] ?? HOLD_COPY.choice;
  $('hold-why').textContent = a;
  $('hold-detail').textContent =
    why === 'blocked' && platform.ios
      ? 'Opened this from an app? Open it in Safari to use the mic.'
      : (why === 'denied' || why === 'blocked') && !platform.ios
        ? MIC_SETTINGS
        : b;
  $('retry').hidden = !navigator.mediaDevices;
  show('hold');
  stage.live = true;
  if (!startedAt) startedAt = performance.now();
}

function toInApp(why: string): void {
  track('in_app_browser');
  log('inapp', why);
  if (platform.android) {
    $('inapp-title').textContent = cantHear(platform);
    $('inapp-how').textContent = 'Open this cake in Chrome to use the mic.';
    const a = $<HTMLAnchorElement>('open-chrome');
    a.href = chromeIntent(location.href);
    a.hidden = false;
  } else if (platform.ios) {
    $('inapp-title').textContent = cantHear(platform);
    $('inapp-how').textContent = 'Open this cake in Safari: tap the ··· or share button, then Open in Safari.';
  } else {
    $('inapp-title').textContent = cantHear(platform);
    $('inapp-how').textContent = desktopHow(platform, 'cake');
  }
  show('inapp');
}

$('start').addEventListener('click', () => {
  if (platform.inApp && !platform.hasMediaDevices) return toInApp('in-app');
  void begin();
});
$('retry').addEventListener('click', () => {
  hold.cancel();
  fallbackUsed = false;
  void begin();
});
for (const b of document.querySelectorAll<HTMLElement>('[data-go="hold"]')) b.addEventListener('click', () => toHold('choice'));

// In-app browsers often have no mediaDevices at all: say so up front.
if (platform.inApp && !platform.hasMediaDevices) toInApp('in-app');
else show('start');

// --- Hold-to-blow: pointer anywhere, or Space/Enter on the button ------------

const holdBtn = $<HTMLButtonElement>('hold-btn');
const setHeld = (on: boolean) => {
  holdBtn.setAttribute('aria-pressed', String(on));
  if (on) body.dataset.holding = '';
  else delete body.dataset.holding;
};
document.addEventListener('pointerdown', (e) => {
  if (state !== 'hold') return;
  const t = e.target as HTMLElement;
  if (t.closest('a, button:not(#hold-btn), input, textarea')) return;
  e.preventDefault();
  hold.down(performance.now());
  setHeld(true);
  try {
    (t as Element).setPointerCapture?.(e.pointerId);
  } catch {
    /* not capturable */
  }
});
const release = () => {
  if (!hold.held) return;
  hold.up(performance.now());
  setHeld(false);
};
document.addEventListener('pointerup', release);
document.addEventListener('pointercancel', release);
holdBtn.addEventListener('keydown', (e) => {
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
    e.preventDefault();
    hold.down(performance.now());
    setHeld(true);
  }
});
holdBtn.addEventListener('keyup', (e) => {
  if (e.key === ' ' || e.key === 'Enter') release();
});
holdBtn.addEventListener('blur', release);
holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());

// --- Wind: the louder of the mic and the hold -----------------------------------

const feed = () => {
  const w = state === 'done' ? 0 : Math.max(micWind, hold.value(performance.now()));
  stage.wind = w;
  debug.wind = w;
  requestAnimationFrame(feed);
};
requestAnimationFrame(feed);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) release();
});
