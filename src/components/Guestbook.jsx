import Giscus from '@giscus/react';
import { comments } from '../comments.js';

// The custom theme is served from public/. giscus loads it from its own
// origin, so it needs a public https URL; local dev falls back to plain light.
function themeUrl() {
  if (window.location.protocol !== 'https:') return 'light';
  return new URL(`${import.meta.env.BASE_URL}giscus-theme.css`, window.location.origin).href;
}

export default function Guestbook({ record }) {
  if (!comments.categoryId) return null;

  return (
    <section className="guestbook" aria-labelledby="guestbook-title">
      <div className="guestbook__head mono">
        <span>Listener notes</span>
        <span>{record.catalog}</span>
      </div>
      <h2 id="guestbook-title">Leave a note in the sleeve</h2>
      <p className="guestbook__intro">
        Thoughts, questions, or something you built after listening? Sign in with GitHub and drop it here.
      </p>
      <div className="guestbook__widget">
        <Giscus
          key={record.slug}
          repo={comments.repo}
          repoId={comments.repoId}
          category={comments.category}
          categoryId={comments.categoryId}
          mapping="specific"
          term={record.slug}
          strict="1"
          reactionsEnabled="1"
          emitMetadata="0"
          inputPosition="top"
          theme={themeUrl()}
          lang="en"
          loading="lazy"
        />
      </div>
    </section>
  );
}
