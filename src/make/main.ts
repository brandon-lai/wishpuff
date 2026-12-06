/**
 * The sender: name, age, an optional message, icing and candles, a live
 * preview, then Get link. The link carries the whole cake; nothing is stored.
 */
import '../styles/base.css';
import '../styles/make.css';
import {
  AGE_MAX,
  AGE_MIN,
  ICINGS,
  NAME_MAX,
  NOTE_MAX,
  YEAR_CANDLES_MAX,
  clampAge,
  clean,
  defaultCandles,
  encode,
  graphemes,
  type Cake,
  type CandleStyle,
  type Icing,
} from '../link.ts';
import { detectPlatform } from '../platform.ts';
import { CakeScene, hasWebGL } from '../scene/cake-scene.ts';
import { track } from '../track.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const form = $<HTMLFormElement>('form');
const nameEl = $<HTMLInputElement>('name');
const ageEl = $<HTMLInputElement>('age');
const noteEl = $<HTMLTextAreaElement>('note');
const noteCount = $('note-count');
const candlesHint = $('candles-hint');
const platform = detectPlatform();

const ICING_NAMES: Record<Icing, string> = {
  vanilla: 'Vanilla',
  strawberry: 'Strawberry',
  chocolate: 'Chocolate',
  pistachio: 'Pistachio',
  lemon: 'Lemon',
  blueberry: 'Blueberry',
};
const row = $('icings');
for (const ic of ICINGS) {
  const label = document.createElement('label');
  label.className = 'swatch';
  label.dataset.icing = ic;
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'icing';
  input.value = ic;
  input.checked = ic === 'vanilla';
  const dot = document.createElement('span');
  dot.className = 'swatch__dot';
  dot.setAttribute('aria-hidden', 'true');
  const text = document.createElement('span');
  text.className = 'swatch__name';
  text.textContent = ICING_NAMES[ic];
  label.append(input, dot, text);
  row.append(label);
}

let candlesTouched = false;
const candleInputs = [...form.querySelectorAll<HTMLInputElement>('input[name="candles"]')];
for (const c of candleInputs) c.addEventListener('change', () => (candlesTouched = true));

/** Cap by graphemes, not UTF-16 units, so an emoji or an accent never splits. */
function capField(el: HTMLInputElement | HTMLTextAreaElement, max: number): void {
  const g = graphemes(el.value);
  if (g.length > max) el.value = g.slice(0, max).join('');
}

function readCake(): Cake {
  const age = clampAge(ageEl.value) ?? 8;
  const icing = (form.querySelector<HTMLInputElement>('input[name="icing"]:checked')?.value ?? 'vanilla') as Icing;
  const candles = (form.querySelector<HTMLInputElement>('input[name="candles"]:checked')?.value ?? 'year') as CandleStyle;
  return { name: clean(nameEl.value, NAME_MAX), age, icing, candles: age > YEAR_CANDLES_MAX ? 'number' : candles, note: clean(noteEl.value, NOTE_MAX, true) };
}

function syncCandles(): void {
  const age = clampAge(ageEl.value);
  const year = candleInputs.find((c) => c.value === 'year')!;
  const number = candleInputs.find((c) => c.value === 'number')!;
  if (age !== null && age > YEAR_CANDLES_MAX) {
    year.disabled = true;
    number.checked = true;
    candlesHint.textContent = `Over ${YEAR_CANDLES_MAX}, it’s number candles.`;
    candlesHint.hidden = false;
    return;
  }
  year.disabled = false;
  candlesHint.hidden = true;
  if (!candlesTouched && age !== null) (defaultCandles(age) === 'year' ? year : number).checked = true;
}

function syncNote(): void {
  const left = NOTE_MAX - graphemes(noteEl.value).length;
  noteCount.textContent = left <= 40 ? `${left} ${left === 1 ? 'character' : 'characters'} left` : 'Shown after they blow the candles out.';
}

// --- Preview -------------------------------------------------------------------

let scene: CakeScene | null = null;
if (hasWebGL()) {
  scene = new CakeScene($<HTMLCanvasElement>('preview'), { ...readCake(), name: '' }, { framing: 'preview' });
  // The sender sees the cake in a softly lit room, so the icing colour reads.
  scene.room = 0.5;
  scene.start();
  addEventListener('resize', () => scene?.resize());
  (window as unknown as { __scene: CakeScene }).__scene = scene;
} else {
  $('preview').hidden = true;
  $('still').hidden = false;
}
let pending = 0;
function refresh(): void {
  clearTimeout(pending);
  pending = window.setTimeout(() => {
    const c = readCake();
    scene?.setLook({ ...c, age: clampAge(ageEl.value) ?? 8 });
  }, 120);
}

// --- Validation ------------------------------------------------------------------

function setError(el: HTMLInputElement, msg: string | null): void {
  const err = $(`${el.id}-err`);
  err.textContent = msg ?? '';
  err.hidden = !msg;
  if (msg) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
}

function validate(): HTMLInputElement | null {
  let first: HTMLInputElement | null = null;
  if (!clean(nameEl.value, NAME_MAX)) {
    setError(nameEl, 'Add their name. It’s piped on the cake.');
    first ??= nameEl;
  } else setError(nameEl, null);
  const raw = ageEl.value.trim();
  const n = Number(raw);
  if (!raw) {
    setError(ageEl, 'Add the age they’re turning.');
    first ??= ageEl;
  } else if (!/^\d+$/.test(raw) || n < AGE_MIN || n > AGE_MAX) {
    setError(ageEl, `Use a whole number from ${AGE_MIN} to ${AGE_MAX}.`);
    first ??= ageEl;
  } else setError(ageEl, null);
  return first;
}

nameEl.addEventListener('input', () => {
  capField(nameEl, NAME_MAX);
  if (nameEl.getAttribute('aria-invalid')) validate();
  refresh();
  hideSent();
});
ageEl.addEventListener('input', () => {
  const digits = ageEl.value.replace(/\D/g, '').slice(0, 3);
  if (digits !== ageEl.value) ageEl.value = digits;
  if (ageEl.getAttribute('aria-invalid')) validate();
  syncCandles();
  refresh();
  hideSent();
});
noteEl.addEventListener('input', () => {
  capField(noteEl, NOTE_MAX);
  syncNote();
  hideSent();
});
form.addEventListener('change', (e) => {
  if ((e.target as HTMLInputElement).name === 'icing' || (e.target as HTMLInputElement).name === 'candles') {
    refresh();
    hideSent();
  }
});

// --- Get link ---------------------------------------------------------------------

const sent = $('sent');
const linkEl = $<HTMLInputElement>('link');
function hideSent(): void {
  sent.hidden = true;
}
function showSent(how: 'shared' | 'copied' | 'manual', url: string): void {
  linkEl.value = url;
  $<HTMLAnchorElement>('open').href = url;
  $('sent-title').textContent = how === 'shared' ? 'Cake sent' : how === 'copied' ? 'Link copied' : 'Copy this link';
  $('sent-how').textContent =
    how === 'shared' ? 'Want to send it again? Here’s the link.' : how === 'copied' ? 'Paste it in a message to them.' : 'Select it and copy it into a message to them.';
  sent.hidden = false;
  sent.focus({ preventScroll: true });
  sent.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (how === 'manual') linkEl.select();
}

async function copy(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = validate();
  if (bad) {
    bad.focus();
    return;
  }
  const cake = readCake();
  const url = new URL(encode(cake), location.origin).toString();
  track('cake_link_made');
  // The share sheet must open inside the tap: nothing awaits before it.
  if (platform.mobile && typeof navigator.share === 'function') {
    navigator
      .share({ title: `A birthday cake for ${cake.name}`, text: `Happy birthday, ${cake.name}! Make a wish, then blow on your phone.`, url })
      .then(() => {
        track('cake_link_shared');
        showSent('shared', url);
      })
      .catch(async (err: unknown) => {
        if ((err as DOMException)?.name === 'AbortError') return;
        showSent((await copy(url)) ? 'copied' : 'manual', url);
      });
    return;
  }
  void copy(url).then((ok) => {
    if (ok) track('cake_link_copied');
    showSent(ok ? 'copied' : 'manual', url);
  });
});

$('copy').addEventListener('click', async () => {
  const ok = await copy(linkEl.value);
  if (ok) {
    track('cake_link_copied');
    $('sent-title').textContent = 'Link copied';
    $('sent-how').textContent = 'Paste it in a message to them.';
  } else linkEl.select();
});

syncCandles();
syncNote();
