import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import prerender from './plugins/prerender.js';
import rss from './plugins/rss.js';

// Clean URLs (randysrecords.dev/record/slug) need an absolute base path, so assets
// load from any page depth. The deploy workflow passes the real values from GitHub
// Pages: '/' and https://randysrecords.dev once the custom domain is set, or
// '/Randys_Records_Blog/' and the github.io address before that.
const base = process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, '')}/` : '/';
const siteUrl = process.env.SITE_URL || 'https://randysrecords.dev';
const postsDir = fileURLToPath(new URL('./src/posts', import.meta.url));

export default defineConfig({
  plugins: [react(), prerender({ postsDir, siteUrl }), rss({ postsDir, siteUrl })],
  base,
});
