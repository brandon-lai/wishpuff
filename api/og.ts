/**
 * GET /api/og?to=NAME&icing=X — a 1200×630 link preview for one cake.
 * The plate is the cake scene itself, rendered per icing (tools/og-plates.sh);
 * this only sets the name over its dark left side. The name is drawn as text
 * (satori lays out text, never HTML), capped by the page's own decoder, and
 * left off entirely when the font can't draw it, so the function can't be
 * used to put arbitrary large text or tofu on the domain.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { initWasm, Resvg } from '@resvg/resvg-wasm';
import satori from 'satori';
import { previewFields, nameSize } from './_preview.ts';

// Node, not edge: satori from 0.33.5 (the release that fixed its SVG escaping,
// GHSA-wx4j-mvgx-mqwp) shapes text with HarfBuzz, whose wasm it reads from
// disk. @vercel/og 1.0.3 bundles that satori but ships without hb.wasm, and
// 1.0.1 bundles the unpatched one, so this calls satori and resvg directly.
// vercel.json includes both wasm files in the function.
const require = createRequire(import.meta.url);
let resvgReady: Promise<void> | null = null;
function resvg(): Promise<void> {
  resvgReady ??= initWasm(readFileSync(require.resolve('@resvg/resvg-wasm/index_bg.wasm')));
  return resvgReady;
}

const INK = '#f3ede9'; // umber-100: the page's foreground on the dark room
const SOFT = '#c6bbb4'; // umber-300: its muted text

const cache = new Map<string, Promise<ArrayBuffer>>();
function asset(origin: string, path: string): Promise<ArrayBuffer> {
  let p = cache.get(path);
  if (!p) {
    p = fetch(new URL(path, origin)).then((r) => {
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      return r.arrayBuffer();
    });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return p;
}

function dataUri(buf: ArrayBuffer, type: string): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return `data:${type};base64,${btoa(bin)}`;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const f = previewFields(url.search);
  const [plate, display, body] = await Promise.all([
    asset(url.origin, `/og/plate-${f.icing}.jpg`),
    asset(url.origin, '/og/og-display.ttf'),
    asset(url.origin, '/og/og-body.ttf'),
  ]);
  const big = f.name ?? 'you';
  const size = f.name ? nameSize(f.name) : 112;
  const tree = h(
    'div',
    { width: 1200, height: 630, display: 'flex', position: 'relative', backgroundColor: '#0b0604' },
    { type: 'img', props: { src: dataUri(plate, 'image/jpeg'), width: 1200, height: 630, style: { position: 'absolute', left: 0, top: 0 } } },
    h('div', { position: 'absolute', left: 48, top: 36, fontFamily: 'Display', fontSize: 26, color: INK }, 'Wishpuff'),
    h(
      'div',
      { position: 'absolute', left: 48, top: 0, bottom: 0, width: 540, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
      h('div', { fontFamily: 'Body', fontSize: 34, color: SOFT, marginBottom: 6 }, 'A birthday cake for'),
      h('div', { fontFamily: 'Display', fontSize: size, lineHeight: 1.02, color: INK, letterSpacing: -1, wordBreak: 'break-word' }, big),
      h('div', { fontFamily: 'Body', fontSize: 30, color: SOFT, marginTop: 28 }, 'Make a wish, then blow on your phone.'),
    ),
  );
  const [svg] = await Promise.all([
    satori(tree as unknown as Parameters<typeof satori>[0], {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Display', data: display, weight: 700, style: 'normal' },
        { name: 'Body', data: body, weight: 400, style: 'normal' },
      ],
    }),
    resvg(),
  ]);
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(png as Uint8Array<ArrayBuffer>, {
    headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400, s-maxage=31536000, immutable' },
  });
}
