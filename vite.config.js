import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site lives at https://randysrecords.dev (custom domain set in the repo's
// Settings -> Pages). A relative `base` works there and at the old
// rleandicho.github.io/Randys_Records_Blog/ address, which redirects to it.
export default defineConfig({
  plugins: [react()],
  base: './',
});
