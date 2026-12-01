import { Outlet, ScrollRestoration } from 'react-router-dom';

export default function App() {
  return (
    <>
      <Outlet />
      <footer className="site-footer">
        <span className="site-footer__left">
          Randy's Records · Made at home
          <a className="rss-link" href="rss.xml" title="Subscribe with any RSS reader">
            <span className="rss-link__disc" aria-hidden="true" />
            RSS feed
          </a>
        </span>
        <span className="site-footer__stripes" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span>Page contains AI Generated Content</span>
      </footer>
      <ScrollRestoration />
    </>
  );
}
