import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { trackPage } from './analytics.js';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => trackPage(pathname), [pathname]);

  return (
    <>
      <Outlet />
      <footer className="site-footer">
        <span className="site-footer__left">
          Randy's Records · Made at home
          <a className="rss-link" href={`${import.meta.env.BASE_URL}rss.xml`} title="Subscribe with any RSS reader">
            <span className="rss-link__disc" aria-hidden="true" />
            RSS feed
          </a>
        </span>
        <span className="site-footer__stripes" aria-hidden="true">
          <i /> <i /> <i />
        </span>
        <span>
          Page contains AI Generated Content ·{' '}
          <a href="https://www.microsoft.com/privacy/privacystatement" target="_blank" rel="noreferrer">
            Analytics by Microsoft Clarity
          </a>
        </span>
      </footer>
      <ScrollRestoration />
    </>
  );
}
