import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { parseFrontmatter } from '../src/lib/frontmatter.js';

// Builds rss.xml from the published posts in src/posts/*.md.
// Private posts (src/posts/private/) and `draft: true` posts are never included.
const TITLE = "Randy's Records";
const DESCRIPTION = "A wall of records on the tech projects I'm building.";

const escapeXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Keep the post HTML inside CDATA, splitting any "]]>" so it can't end the section early.
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;

// Feed readers show posts away from the site, so relative image and link paths become full URLs.
function absolutize(html, SITE_URL) {
  return html.replace(/(\s(?:src|href))="(?![a-z][a-z0-9+.-]*:|#|\/\/)([^"]*)"/gi, (_, attr, path) => {
    return `${attr}="${SITE_URL}/${path.replace(/^\.?\//, '')}"`;
  });
}

export function readPublishedPosts(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const { data, body } = parseFrontmatter(readFileSync(join(dir, file), 'utf8'));
      return { slug, data, body };
    })
    .filter((p) => p.data.draft !== true)
    .sort((a, b) => new Date(b.data.date ?? 0) - new Date(a.data.date ?? 0));
}

export function buildFeed(posts, SITE_URL = 'https://randysrecords.dev') {
  const items = posts.map(({ slug, data, body }) => {
    const link = `${SITE_URL}/record/${encodeURIComponent(slug)}`;
    const tags = (Array.isArray(data.tags) ? data.tags : []).map((t) => `      <category>${escapeXml(t)}</category>`);
    return [
      '    <item>',
      `      <title>${escapeXml(data.title ?? slug)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="false">randysrecords-${escapeXml(slug)}</guid>`,
      data.date ? `      <pubDate>${new Date(data.date).toUTCString()}</pubDate>` : null,
      data.description ? `      <description>${escapeXml(data.description)}</description>` : null,
      ...tags,
      `      <content:encoded>${cdata(absolutize(marked.parse(body, { gfm: true }), SITE_URL))}</content:encoded>`,
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const newest = posts.find((p) => p.data.date);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(TITLE)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${newest ? `    <lastBuildDate>${new Date(newest.data.date).toUTCString()}</lastBuildDate>\n` : ''}${items.map((i) => `${i}\n`).join('')}  </channel>
</rss>
`;
}

/** Vite plugin: writes rss.xml into the build, and serves the same feed at /rss.xml under `npm run dev`. */
export default function rss({ postsDir, siteUrl }) {
  const feed = () => buildFeed(readPublishedPosts(postsDir), siteUrl.replace(/\/$/, ''));
  return {
    name: 'randys-records-rss',
    configureServer(server) {
      server.middlewares.use('/rss.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
        res.end(feed());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: feed() });
    },
  };
}
