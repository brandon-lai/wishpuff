/**
 * GET /cake?to=…&age=…&icing=…&candles=… — the recipient page, with link
 * preview tags for this one cake. The page itself is the static shell the
 * build writes to /_cake (vite.config.ts moves it there, so this rewrite owns
 * /cake); this only swaps its generic og tags for the friend's name. The
 * #note fragment never reaches a server, so the message is never here.
 */
import { injectMeta, previewFields } from './_preview.ts';

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  let html: string;
  try {
    const r = await fetch(new URL('/_cake', url.origin));
    if (!r.ok) throw new Error(String(r.status));
    html = await r.text();
  } catch {
    // Without the shell, send people to it directly; browsers keep the
    // #fragment across a redirect, so the message still arrives.
    return Response.redirect(new URL(`/_cake${url.search}`, url.origin).toString(), 302);
  }
  return new Response(injectMeta(html, url.origin, previewFields(url.search)), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400',
    },
  });
}
