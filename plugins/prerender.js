import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { buildRecords } from '../src/lib/catalog.js';

// Writes a real HTML file for every page after `vite build`, so each clean URL
// is served directly by GitHub Pages with its own title, description and link
// preview tags:
//
//   dist/index.html              → /
//   dist/record/<slug>.html      → /record/<slug>   (Pages serves it without the .html)
//   dist/contact.html            → /contact
//   dist/subscribe.html          → /subscribe
//   dist/404.html                → anything else (boots the app, which shows "Out of stock"
//                                  or the right page for routes added later)
//   dist/sitemap.xml, robots.txt
//
// Each file is the built index.html with page-specific <head> tags, plus the post
// text inside <noscript> for crawlers and readers with JavaScript off. The app
// itself still renders everything in the browser, exactly as before.
// Only published posts (src/posts/*.md, not drafts, not src/posts/private/) are built.

const SITE_NAME = "Randy's Records";
const SITE_DESCRIPTION = "Randy's Records — a wall of records on the tech projects I'm building.";

// Pages that aren't records. Add one here when a new tab gets its own route.
const PAGES = [
  { path: 'about', title: `About · ${SITE_NAME}`, description: 'About Randy, the person behind the records.' },
  { path: 'contact', title: `Contact · ${SITE_NAME}`, description: 'Get in touch with Randy.' },
  { path: 'subscribe', title: `Subscribe · ${SITE_NAME}`, description: "Follow Randy's Records in any RSS feed reader." },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function readPosts(dir) {
  if (!existsSync(dir)) return {};
  return Object.fromEntries(
    readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => [f, readFileSync(join(dir, f), 'utf8')]),
  );
}

function headTags({ title, description, url, type = 'website', published }) {
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    published ? `<meta property="article:published_time" content="${published}" />` : null,
    `<meta name="twitter:card" content="summary" />`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** Swap the template's <title> and description for this page's tags, and drop the fallback into #root. */
function page(template, head, noscript = '') {
  let html = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `  ${head}\n  </head>`);
  if (noscript) html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript>${noscript}</noscript>`);
  return html;
}

function write(outDir, file, content) {
  const target = join(outDir, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

export default function prerender({ postsDir, siteUrl }) {
  let base = '/';
  let outDir = 'dist';
  const site = siteUrl.replace(/\/$/, '');
  // Full URL of a path inside the site, e.g. url('record/x') → https://randysrecords.dev/record/x
  const url = (path = '') => `${site}/${path}`;

  return {
    name: 'randys-records-prerender',
    apply: 'build',
    configResolved(config) {
      base = config.base;
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const records = buildRecords(readPosts(postsDir), { base });
      const link = (path) => `${base}${path}`;

      // Home: the list of records, so crawlers can find every post.
      const list = records.map((r) => `<li><a href="${link(`record/${r.slug}`)}">${esc(r.title)}</a></li>`).join('');
      write(outDir, 'index.html', page(template, headTags({ title: SITE_NAME, description: SITE_DESCRIPTION, url: url() }), list && `<ul>${list}</ul>`));

      for (const r of records) {
        const description = r.description || `${r.catalog} · ${r.minutes} min read`;
        const head = headTags({
          title: `${r.title} · ${SITE_NAME}`,
          description,
          url: url(`record/${r.slug}`),
          type: 'article',
          published: r.date.toISOString(),
        });
        const body = `<article><h1>${esc(r.title)}</h1>${r.description ? `<p>${esc(r.description)}</p>` : ''}${r.html}</article>`;
        write(outDir, `record/${r.slug}.html`, page(template, head, body));
      }

      for (const p of PAGES) {
        write(outDir, `${p.path}.html`, page(template, headTags({ title: p.title, description: p.description, url: url(p.path) })));
      }

      write(
        outDir,
        '404.html',
        page(template, `<title>${esc(SITE_NAME)}</title>\n    <meta name="robots" content="noindex" />`),
      );

      const paths = ['', ...PAGES.map((p) => p.path), ...records.map((r) => `record/${r.slug}`)];
      write(
        outDir,
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${esc(url(p))}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      );
      write(outDir, 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url('sitemap.xml')}\n`);
    },
  };
}
