/**
 * The cake link. Everything a cake needs lives in the URL, because v1 has no
 * database. Anyone can hand-craft a link, so decoding treats every field as
 * untrusted text: lengths are capped by grapheme, control and bidi-override
 * characters are removed, ages are clamped, and unknown values fall back to
 * defaults. The page only ever shows these values with textContent.
 *
 * Shape: /cake?to=NAME&age=N&icing=X&candles=year|number#note=MESSAGE
 * The message rides in the #fragment, which browsers never send to a server,
 * so it can't land in the host's request logs or in the link preview. The
 * name and age are in the query because the preview image needs them.
 */

export const NAME_MAX = 32;
export const NOTE_MAX = 140;
export const AGE_MIN = 1;
export const AGE_MAX = 120;
/** Above this, a cake can't hold one candle per year; it uses numbers. */
export const YEAR_CANDLES_MAX = 100;
/** The default switches to number-shaped candles above this age. */
export const NUMBER_CANDLES_FROM = 31;

export const ICINGS = ['vanilla', 'strawberry', 'chocolate', 'pistachio', 'lemon', 'blueberry'] as const;
export type Icing = (typeof ICINGS)[number];
export type CandleStyle = 'year' | 'number';

export interface Cake {
  name: string;
  age: number;
  icing: Icing;
  candles: CandleStyle;
  note: string;
}

export type Decoded =
  | { ok: true; cake: Cake; repaired: string[] }
  | { ok: false; reason: 'missing' | 'bad-name' };

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;

/** Split into user-perceived characters, so emoji and accents cap cleanly. */
export function graphemes(s: string): string[] {
  if (segmenter) return Array.from(segmenter.segment(s), (x) => x.segment);
  return Array.from(s);
}

/**
 * Clean one untrusted text field: drop control characters (keeping newlines
 * only where allowed), bidi overrides and isolates that could flip the
 * surrounding page, and zero-width tricks other than the joiners emoji and
 * Indic and Arabic scripts need. Collapse whitespace and cap by grapheme.
 */
export function clean(raw: string, max: number, multiline = false): string {
  let s = raw.normalize('NFC');
  s = s.replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F\u061C]/g, '');
  // U+FFFD is what a link cut mid-character decodes to; drop it rather than show it.
  s = s.replace(/[\u200B\u2060\uFEFF\uFFFD]/g, '');
  s = multiline ? s.replace(/\r\n?/g, '\n') : s.replace(/[\r\n\t]+/g, ' ');
  // eslint-disable-next-line no-control-regex
  s = s.replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F-\u009F]/g : /[\u0000-\u001F\u007F-\u009F]/g, '');
  s = multiline ? s.replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n') : s.replace(/\s+/g, ' ');
  s = s.trim();
  const g = graphemes(s);
  return g.length > max ? g.slice(0, max).join('').trim() : s;
}

export function clampAge(raw: unknown): number | null {
  const n = typeof raw === 'number' ? raw : Number.parseInt(String(raw ?? '').trim(), 10);
  if (!Number.isFinite(n)) return null;
  return Math.min(AGE_MAX, Math.max(AGE_MIN, Math.round(n)));
}

export function defaultCandles(age: number): CandleStyle {
  return age >= NUMBER_CANDLES_FROM ? 'number' : 'year';
}

/** The candle style a cake actually renders: year candles cap at 100. */
export function effectiveCandles(cake: Pick<Cake, 'age' | 'candles'>): CandleStyle {
  return cake.age > YEAR_CANDLES_MAX ? 'number' : cake.candles;
}

/** The URL path, query and fragment for a cake (relative to the origin). */
export function encode(cake: Cake): string {
  const q = new URLSearchParams();
  q.set('to', clean(cake.name, NAME_MAX));
  q.set('age', String(clampAge(cake.age) ?? AGE_MIN));
  if (cake.icing !== 'vanilla') q.set('icing', cake.icing);
  if (cake.candles !== defaultCandles(cake.age)) q.set('candles', cake.candles);
  const note = clean(cake.note, NOTE_MAX, true);
  const hash = note ? `#${new URLSearchParams({ note }).toString()}` : '';
  return `/cake?${q.toString()}${hash}`;
}

function safeParams(s: string): URLSearchParams {
  // A truncated link can end in a broken %-escape, which URLSearchParams
  // tolerates but decodeURIComponent doesn't. Repair lone '%' first.
  return new URLSearchParams(s.replace(/%(?![0-9a-fA-F]{2})/g, '%25'));
}

/** Read a cake from location.search and location.hash. Never throws. */
export function decode(search: string, hash: string): Decoded {
  try {
    const q = safeParams(search.replace(/^\?/, ''));
    const h = safeParams(hash.replace(/^#/, ''));
    const repaired: string[] = [];
    const rawName = q.get('to');
    if (rawName === null) return { ok: false, reason: 'missing' };
    const name = clean(rawName, NAME_MAX);
    if (!name) return { ok: false, reason: 'bad-name' };
    if (name !== rawName.trim()) repaired.push('name');
    let age = clampAge(q.get('age'));
    if (age === null) {
      age = AGE_MIN;
      repaired.push('age');
    } else if (String(age) !== (q.get('age') ?? '').trim()) repaired.push('age');
    const ic = q.get('icing') ?? 'vanilla';
    const icing = (ICINGS as readonly string[]).includes(ic) ? (ic as Icing) : 'vanilla';
    if (icing !== ic) repaired.push('icing');
    const cs = q.get('candles');
    let candles: CandleStyle = cs === 'year' || cs === 'number' ? cs : defaultCandles(age);
    if (cs !== null && cs !== candles) repaired.push('candles');
    if (age > YEAR_CANDLES_MAX) candles = 'number';
    const note = clean(h.get('note') ?? '', NOTE_MAX, true);
    return { ok: true, cake: { name, age, icing, candles, note }, repaired };
  } catch {
    return { ok: false, reason: 'missing' };
  }
}

/** The text direction a name or message should use, from its first strong character. */
export function dirOf(s: string): 'rtl' | 'ltr' {
  const m = s.match(/[\p{L}]/u);
  return m && /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(m[0]) ? 'rtl' : 'ltr';
}
