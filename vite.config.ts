import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const page = (name: string) => resolve(import.meta.dirname, `${name}.html`);

export default defineConfig({
  build: {
    target: 'es2022',
    rollupOptions: {
      input: { index: page('index'), lab: page('lab'), cake: page('cake') },
    },
  },
  server: { host: '127.0.0.1' },
});
