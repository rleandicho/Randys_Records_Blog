import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Masthead from '../components/Masthead.jsx';
import Tabs from '../components/Tabs.jsx';
import { records, formatDate } from '../lib/records.js';

// The feed's full address, e.g. https://randysrecords.dev/rss.xml
const feedUrl = () => new URL(`${import.meta.env.BASE_URL}rss.xml`, window.location.origin).href;

// Free readers. `add` builds a one-click "subscribe" link where the reader supports one.
const READERS = [
  {
    name: 'Feedly',
    where: 'Web, iPhone, Android',
    href: 'https://feedly.com',
    add: (url) => `https://feedly.com/i/subscription/feed/${encodeURIComponent(url)}`,
  },
  {
    name: 'Inoreader',
    where: 'Web, iPhone, Android',
    href: 'https://www.inoreader.com',
    add: (url) => `https://www.inoreader.com/?add_feed=${encodeURIComponent(url)}`,
  },
  { name: 'NetNewsWire', where: 'Mac, iPhone, iPad', href: 'https://netnewswire.com' },
  { name: 'Feeder', where: 'Android', href: 'https://play.google.com/store/apps/details?id=com.nononsenseapps.feeder.play' },
];

export default function Subscribe() {
  const [copied, setCopied] = useState(false);
  const url = feedUrl();

  useEffect(() => {
    document.title = "Subscribe · Randy's Records";
    return () => (document.title = "Randy's Records");
  }, []);

  async function copy(e) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: select the address so it can be copied by hand.
      const field = e.currentTarget.parentElement.querySelector('input');
      field.focus();
      field.select();
    }
  }

  const latest = records.slice(0, 5);

  return (
    <div className="listening contact-page subscribe-page">
      <header className="listening__bar">
        <Masthead small />
      </header>
      <Tabs active="subscribe" />

      <section className="contact subscribe">
        <span className="mono eyebrow">Bonus track · Take it home</span>
        <h1>Subscribe</h1>
        <p className="lede">
          Get every new record the day it's pressed, without checking back. This site has an <strong>RSS feed</strong>: a
          free, private way to follow blogs. You add the feed to a reader app once, and new posts show up there like
          a mailbox for websites. No account here, no email, no algorithm.
        </p>

        <div className="subscribe__feed">
          <label className="mono subscribe__label" htmlFor="feed-url">
            Feed address
          </label>
          <div className="subscribe__copy">
            <input id="feed-url" readOnly value={url} onFocus={(e) => e.target.select()} />
            <button type="button" className="subscribe__button" onClick={copy}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <h2 className="subscribe__heading">How to subscribe</h2>
        <ol className="contact__list subscribe__steps">
          {[
            'Pick a feed reader below. They are all free.',
            'Copy the feed address above.',
            'In the reader, choose "Add" or "Follow" and paste it in. Some readers have a one-click button here.',
          ].map((step, i) => (
            <li key={i} className="contact__item subscribe__step">
              <span className="contact__no mono">{String(i + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <h2 className="subscribe__heading">Feed readers</h2>
        <ul className="subscribe__readers">
          {READERS.map((r) => (
            <li key={r.name} className="subscribe__reader">
              <span className="subscribe__disc" aria-hidden="true" />
              <span className="subscribe__reader-text">
                <a href={r.href} target="_blank" rel="noreferrer">
                  {r.name}
                </a>
                <span className="mono subscribe__where">{r.where}</span>
              </span>
              {r.add && (
                <a className="subscribe__add mono" href={r.add(url)} target="_blank" rel="noreferrer">
                  Add in one click
                </a>
              )}
            </li>
          ))}
        </ul>

        <h2 className="subscribe__heading">Latest on the feed</h2>
        {latest.length ? (
          <ul className="contact__list">
            {latest.map((r) => (
              <li key={r.slug} className="contact__item subscribe__post">
                <span className="contact__no mono">{r.catalog}</span>
                <Link to={`/record/${r.slug}`} viewTransition>
                  {r.title}
                </Link>
                <span className="mono contact__label">{formatDate(r.date)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="subscribe__empty">
            The wall is still empty. Subscribe now and the first record lands in your reader the day it's out.
          </p>
        )}

        <p className="subscribe__raw mono">
          Reader apps use the raw feed at <a href={`${import.meta.env.BASE_URL}rss.xml`}>rss.xml</a>. It looks like
          code in a browser, and that's normal.
        </p>
      </section>
    </div>
  );
}
