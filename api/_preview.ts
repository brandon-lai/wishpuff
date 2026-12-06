/**
 * Link previews for a cake. Crawlers (iMessage, WhatsApp, Slack and the rest)
 * never run the page's script and never see the #fragment, so the preview can
 * only use what reaches the server: the query. The message stays in the
 * fragment and never reaches here. The preview names the friend and shows the
 * icing; nothing else from the link is read.
 *
 * Everything here treats the link as untrusted: it goes through the page's
 * own decoder (caps, control and bidi characters removed), is escaped for
 * HTML, and the image draws it as text, never markup.
 */
import { decode, graphemes, ICINGS, type Icing } from '../src/link.ts';
import { DISPLAY_COVERAGE } from './_coverage.ts';

export interface PreviewFields {
  /** The friend's name, or null when the link has none or the font can't draw it. */
  name: string | null;
  /** The name as the page shows it, for the text meta tags (any script). */
  title: string | null;
  icing: Icing;
}

function covered(cp: number): boolean {
  let lo = 0;
  let hi = DISPLAY_COVERAGE.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const [a, b] = DISPLAY_COVERAGE[mid];
    if (cp < a) hi = mid - 1;
    else if (cp > b) lo = mid + 1;
    else return true;
  }
  return false;
}

/** True when every character of s is one the preview font can draw. */
export function drawable(s: string): boolean {
  for (const ch of s) if (!covered(ch.codePointAt(0)!)) return false;
  return true;
}

export function previewFields(search: string): PreviewFields {
  const d = decode(search, '');
  if (!d.ok) return { name: null, title: null, icing: 'vanilla' };
  const { name, icing } = d.cake;
  return { name: drawable(name) ? name : null, title: name, icing: (ICINGS as readonly string[]).includes(icing) ? icing : 'vanilla' };
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** The image URL for a cake's preview: only the name and icing travel. */
export function imageUrl(origin: string, f: PreviewFields): string {
  const q = new URLSearchParams();
  if (f.name) q.set('to', f.name);
  if (f.icing !== 'vanilla') q.set('icing', f.icing);
  const s = q.toString();
  return `${origin}/api/og${s ? `?${s}` : ''}`;
}

/** The og block for one cake, replacing the generic one between <!--og--> markers. */
export function metaBlock(origin: string, f: PreviewFields): string {
  const title = f.title ? `A birthday cake for ${f.title}` : 'A birthday cake for you';
  const alt = f.name
    ? `A birthday cake with lit candles in a dark room, and the words “A birthday cake for ${f.name}”.`
    : 'A birthday cake with lit candles in a dark room.';
  const e = escapeHtml;
  return [
    '<!--og-->',
    `<meta property="og:site_name" content="Wishpuff" />`,
    `<meta property="og:title" content="${e(title)}" />`,
    `<meta property="og:description" content="Make a wish, then blow on your phone to put the candles out." />`,
    `<meta property="og:image" content="${e(imageUrl(origin, f))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${e(alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    '<!--/og-->',
  ].join('\n    ');
}

/** Put one cake's meta into the page shell, and its name into the title. */
export function injectMeta(html: string, origin: string, f: PreviewFields): string {
  const start = html.indexOf('<!--og-->');
  const end = html.indexOf('<!--/og-->');
  if (start < 0 || end < start) return html;
  let out = html.slice(0, start) + metaBlock(origin, f) + html.slice(end + '<!--/og-->'.length);
  if (f.title) {
    // A function replacer, so a name holding $& or $' is inserted literally rather than as a pattern.
    const t = `<title>${escapeHtml(`A birthday cake for ${f.title}`)} · Wishpuff</title>`;
    out = out.replace(/<title>[^<]*<\/title>/, () => t);
  }
  return out;
}

/** Font size for the name on a 1200×630 card: big for a short name, two lines at most for 32 characters. */
export function nameSize(name: string): number {
  const n = graphemes(name).length;
  if (n <= 8) return 112;
  if (n <= 12) return 96;
  if (n <= 18) return 80;
  if (n <= 24) return 68;
  return 58;
}
