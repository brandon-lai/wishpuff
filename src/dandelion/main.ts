/**
 * The dandelion: a seed head against soft daylight. One tap starts audio and
 * asks for the mic; a second of silence measures the air; then a soft breath
 * loosens a few seeds and a strong one clears the head. Bare, tap to grow a
 * new one. Without a mic, press and hold.
 */
import '../styles/base.css';
import '../styles/scene.css';
import { detectPlatform, chromeIntent, cantHear, desktopHow, inHomeBrowser } from '../platform.ts';
import { startMic, unlockAudio, type MicHandle } from '../mic.ts';
import { DandelionScene } from '../scene/dandelion-scene.ts';
import { hasWebGL } from '../scene/cake-scene.ts';
import { DandelionSim, SEEDS_HIGH } from './sim.ts';
import { HoldWind } from '../cake/hold.ts';
import { Sounds } from '../audio/player.ts';
import { track } from '../track.ts';
import { keepFocus, panelSpeech } from '../panels.ts';

type State = 'start' | 'asking' | 'listening' | 'blow' | 'hold' | 'inapp' | 'bare';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const body = document.body;
const live = $('live');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const platform = detectPlatform();
const NO_BREATH_HINT_MS = 20000;
/** Seeds leaving in one go that earn a whoosh, and how often it may play. */
const WHOOSH_SEEDS = 8;
const WHOOSH_GAP_MS = 900;

let state: State = 'start';
let mode: 'mic' | 'hold' = 'mic';
let mic: MicHandle | null = null;
let sounds: Sounds | null = null;
let micWind = 0;
let listeningSince = 0;
let sawBreath = false;
const hold = new HoldWind();

/** Debug and test state, read by the CDP proxy tests. Holds no audio. */
interface Debug {
  state: State;
  events: { t: number; type: string; detail?: unknown }[];
  wind: number;
  tier: string;
  released: () => number;
  attached: () => number;
  inAir: () => number;
  frameMs: () => number;
}
const debug: Debug = { state, events: [], wind: 0, tier: 'none', released: () => 0, attached: () => 0, inAir: () => 0, frameMs: () => 0 };
(window as unknown as { __dandelion: Debug }).__dandelion = debug;
const log = (type: string, detail?: unknown) => debug.events.push({ t: performance.now(), type, detail });

// Panels whose words are already spoken some other way: the first screen is
// the page itself, and the ending has its own announcement.
const QUIET_PANELS = new Set<string>(['start', 'bare']);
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

// --- The stage -------------------------------------------------------------

interface Stage {
  sim: DandelionSim;
  wind: number;
  live: boolean;
  onRelease: ((indices: number[]) => void) | null;
  onBare: (() => void) | null;
  grow(): void;
  start(): void;
}

/** Without WebGL: a still of the head and a text count, same rules. */
class StillStage implements Stage {
  sim = new DandelionSim(SEEDS_HIGH, platform.mobile ? 'phone' : 'laptop');
  wind = 0;
  live = false;
  onRelease: Stage['onRelease'] = null;
  onBare: Stage['onBare'] = null;
  private last = 0;
  private wasBare = false;
  grow(): void {
    this.sim.grow();
    this.wasBare = false;
  }
  start(): void {
    $('stage').hidden = true;
    $('still').hidden = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      const freed = this.sim.step(this.live ? this.wind : 0, dt);
      if (freed.length) this.onRelease?.(freed);
      if (this.sim.bare && !this.wasBare) {
        this.wasBare = true;
        this.onBare?.();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

let stage: Stage;
if (hasWebGL()) {
  const sc = new DandelionScene($<HTMLCanvasElement>('stage'), { reducedMotion: reduced, device: platform.mobile ? 'phone' : 'laptop' });
  stage = sc;
  debug.tier = sc.quality.tier;
  debug.frameMs = () => {
    const s = [...sc.frameMs].sort((a, b) => a - b);
    return s.length ? s[s.length >> 1] : 0;
  };
  addEventListener('resize', () => sc.resize());
  (window as unknown as { __scene: DandelionScene }).__scene = sc;
} else {
  stage = new StillStage();
  debug.tier = 'still';
}
debug.released = () => stage.sim.released;
debug.attached = () => stage.sim.attached;
debug.inAir = () => stage.sim.free;
stage.start();
track('dandelion_opened');

const count = $('count');
function updateCount(): void {
  // The count only shows where there's no picture to count from.
  count.hidden = !(stage instanceof StillStage);
  count.textContent = `${stage.sim.attached} of ${stage.sim.count} seeds still on the head`;
}
updateCount();

let lastWhoosh = 0;
let lastAnnounce = 0;
stage.onRelease = (indices) => {
  log('release', { n: indices.length, attached: stage.sim.attached });
  updateCount();
  const now = performance.now();
  if (indices.length >= WHOOSH_SEEDS && now - lastWhoosh > WHOOSH_GAP_MS) {
    lastWhoosh = now;
    sounds?.whoosh(Math.floor(now));
  }
  if (now - lastAnnounce > 2000 && !stage.sim.bare) {
    lastAnnounce = now;
    announce(`${stage.sim.attached} seeds left.`);
  }
};
stage.onBare = () => {
  log('bare');
  track('dandelion_cleared');
  hold.cancel();
  setHeld(false);
  show('bare');
  announce('Every seed is on its way. Grow a new one when you’re ready.');
};

function grow(): void {
  log('grow');
  track('dandelion_regrown');
  stage.grow();
  updateCount();
  if (mode === 'hold') show('hold');
  else if (mic) show('blow');
  else show('start');
}
$('grow').addEventListener('click', grow);

// --- Starting: one tap -------------------------------------------------------

function stopMic(): void {
  mic?.stop();
  mic = null;
  micWind = 0;
  sounds?.setDetector(null);
  sounds?.stopRoom();
}

async function begin(): Promise<void> {
  let ctx: AudioContext | null = null;
  try {
    ctx = unlockAudio();
    sounds ??= new Sounds(ctx);
  } catch {
    ctx = null;
  }
  if (!ctx) return toHold('error');
  mode = 'mic';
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
    // Only a known in-app browser gets "open it elsewhere"; Safari itself also
    // refuses without a prompt when the site's mic is set to Deny.
    if ((result === 'unsupported' && !inHomeBrowser(platform)) || (result === 'blocked' && platform.inApp)) return toInApp(result);
    return toHold(result);
  }
  mic = result;
  track('mic_allowed');
  log('mic', { label: result.info.label, settings: result.info.settings });
  sounds?.setDetector(result.detector);
  show('listening');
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
const HOLD_DETAIL = 'A short press is a soft breath. Hold longer to blow harder.';

const HOLD_COPY: Record<string, string> = {
  denied: 'The mic is off. Press and hold anywhere to blow.',
  blocked: 'The mic is blocked. Press and hold anywhere to blow.',
  nomic: 'No microphone found. Press and hold anywhere to blow.',
  unsupported: 'This browser can’t use the mic. Press and hold anywhere to blow.',
  error: 'The mic didn’t start. Press and hold anywhere to blow.',
  choice: 'Press and hold anywhere to blow.',
};

function toHold(why: string): void {
  if (why !== 'choice') track(why === 'denied' || why === 'blocked' ? 'mic_denied' : 'mic_unavailable');
  track('fallback_used');
  mode = 'hold';
  stopMic();
  $('hold-why').textContent =
    why === 'blocked' && platform.ios
      ? 'The mic is blocked. Opened this from an app? Open it in Safari, or press and hold anywhere to blow.'
      : (HOLD_COPY[why] ?? HOLD_COPY.choice);
  $('hold-detail').textContent = (why === 'denied' || why === 'blocked') && !platform.ios ? MIC_SETTINGS : HOLD_DETAIL;
  $('retry').hidden = !navigator.mediaDevices;
  show('hold');
  stage.live = true;
}

function toInApp(why: string): void {
  track('in_app_browser');
  log('inapp', why);
  $('inapp-title').textContent = cantHear(platform);
  if (platform.android) {
    $('inapp-how').textContent = 'Open this page in Chrome to use the mic.';
    const a = $<HTMLAnchorElement>('open-chrome');
    a.href = chromeIntent(location.href);
    a.hidden = false;
  } else if (platform.ios) {
    $('inapp-how').textContent = 'Open this page in Safari: tap the ··· or share button, then Open in Safari.';
  } else {
    $('inapp-how').textContent = desktopHow(platform, 'page');
  }
  show('inapp');
}

$('start').addEventListener('click', () => {
  if (platform.inApp && !platform.hasMediaDevices) return toInApp('in-app');
  void begin();
});
$('retry').addEventListener('click', () => {
  hold.cancel();
  void begin();
});
for (const b of document.querySelectorAll<HTMLElement>('[data-go="hold"]')) b.addEventListener('click', () => toHold('choice'));

if (platform.inApp && !platform.hasMediaDevices) toInApp('in-app');
else show('start');

// --- Hold-to-blow, and a tap on the bare head grows a new one -------------------

const holdBtn = $<HTMLButtonElement>('hold-btn');
function setHeld(on: boolean): void {
  holdBtn.setAttribute('aria-pressed', String(on));
  if (on) body.dataset.holding = '';
  else delete body.dataset.holding;
}
document.addEventListener('pointerdown', (e) => {
  const t = e.target as HTMLElement;
  if (t.closest('a, button:not(#hold-btn), input, textarea')) return;
  if (state === 'bare') return grow();
  if (state !== 'hold') return;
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
  const w = state === 'bare' ? 0 : Math.max(micWind, hold.value(performance.now()));
  stage.wind = w;
  debug.wind = w;
  requestAnimationFrame(feed);
};
requestAnimationFrame(feed);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) release();
});
