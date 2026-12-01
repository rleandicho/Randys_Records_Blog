import { buildRecords } from './catalog.js';

// Every .md file in src/posts becomes a record. The filename is the URL slug.
// src/posts/private/ is ignored by git, so those files never leave your computer.
// They only show up while running `npm run dev`, and are never in the live build.
const files = {
  ...import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true }),
  ...(import.meta.env.DEV ? import.meta.glob('../posts/private/*.md', { query: '?raw', import: 'default', eager: true }) : {}),
};

export { ARTS, BANDS } from './catalog.js';
export const records = buildRecords(files, { drafts: import.meta.env.DEV, base: import.meta.env.BASE_URL });
export const getRecord = (slug) => records.find((r) => r.slug === slug);

export function formatDate(d) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
