import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import rss from './plugins/rss.js';

// A relative `base` works at any Pages path, e.g. https://rleandicho.github.io/Randys_Records_Blog/
// Change it to '/' if you move to a custom domain.
export default defineConfig({
  plugins: [react(), rss({ postsDir: fileURLToPath(new URL('./src/posts', import.meta.url)) })],
  base: './',
});
