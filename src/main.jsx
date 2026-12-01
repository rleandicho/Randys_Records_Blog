import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import RecordPage from './pages/RecordPage.jsx';
import NotFound from './pages/NotFound.jsx';
import Subscribe from './pages/Subscribe.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import { startAnalytics } from './analytics.js';
import './styles.css';
import './records.css';

startAnalytics();

// The site's base path: '/' on randysrecords.dev, '/Randys_Records_Blog/' on the
// plain github.io address. Set at build time (see vite.config.js).
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

// Old links used hash URLs (…/#/record/slug). Turn them into the clean URL
// (…/record/slug) before the router reads the address, so they keep working.
if (window.location.hash.startsWith('#/')) {
  const clean = window.location.hash.slice(2);
  window.history.replaceState(null, '', `${basename.replace(/\/$/, '')}/${clean}`);
}

// Clean URLs (randysrecords.dev/record/slug). Each record and page is built into
// its own HTML file (plugins/prerender.js), and 404.html boots the app for anything else.
const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/record/:slug', element: <RecordPage /> },
        { path: '/about', element: <About /> },
        { path: '/contact', element: <Contact /> },
        { path: '/tape/:slug', element: <RecordPage /> }, // links from the tape version
        { path: '/subscribe', element: <Subscribe /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  { basename },
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
