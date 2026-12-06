import { renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const page = (name: string) => resolve(import.meta.dirname, `${name}.html`);

/**
 * /cake belongs to the edge function that adds per-cake link previews
 * (api/cake.ts), and Vercel serves a matching static file before any rewrite.
 * So the built recipient page moves to /_cake.html, which the function reads
 * as its shell. Local preview maps /cake there too.
 */
const cakeShell = (): Plugin => ({
  name: 'wishpuff-cake-shell',
  closeBundle() {
    renameSync(resolve(import.meta.dirname, 'dist/cake.html'), resolve(import.meta.dirname, 'dist/_cake.html'));
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/cake(\.html)?(\?|$)/.test(req.url)) req.url = req.url.replace(/^\/cake(\.html)?/, '/_cake.html');
      next();
    });
  },
});

export default defineConfig({
  plugins: [cakeShell()],
  build: {
    target: 'es2022',
    rollupOptions: {
      input: { index: page('index'), lab: page('lab'), cake: page('cake'), make: page('make'), privacy: page('privacy'), notfound: page('404'), dandelion: page('dandelion') },
    },
  },
  server: { host: '127.0.0.1' },
});
