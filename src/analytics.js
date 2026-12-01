// Visitor analytics, powered by Microsoft Clarity (https://clarity.microsoft.com).
// Clarity records anonymized sessions (clicks, scrolls, heatmaps). It only
// loads on the live site, so `npm run dev` and private posts are never recorded.
const CLARITY_ID = 'zm02soszdj';
const LIVE_HOSTS = ['randysrecords.dev', 'www.randysrecords.dev', 'rleandicho.github.io'];

const enabled = import.meta.env.PROD && LIVE_HOSTS.includes(window.location.hostname);

export function startAnalytics() {
  if (!enabled || window.clarity) return;
  // Microsoft's install snippet, unchanged apart from formatting.
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
}

// Clarity sees the real URL (randysrecords.dev/record/slug). The "page" tag adds the
// route path too, so in Clarity you can filter by the custom tag "page" to see one record.
export function trackPage(path) {
  if (!enabled || !window.clarity) return;
  window.clarity('set', 'page', path);
}
