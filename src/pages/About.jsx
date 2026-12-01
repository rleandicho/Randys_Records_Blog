import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Masthead from '../components/Masthead.jsx';
import Tabs from '../components/Tabs.jsx';
import Vinyl from '../components/Vinyl.jsx';
import { about } from '../about.js';

const isFill = (s) => /^\[.*\]$/s.test(String(s).trim());

/** Text from about.js. Anything still in [brackets] is highlighted as "fill me in". */
function T({ children }) {
  if (!isFill(children)) return children;
  return (
    <mark className="fill-in" title="Placeholder: edit src/about.js">
      {String(children).trim().slice(1, -1)}
    </mark>
  );
}

// Photos live in public/ (e.g. 'about/me.jpg'). Pin them to the site root so they
// load from /about at any base path; full URLs are left alone.
const photoSrc = (p) => (/^[a-z]+:|^\//i.test(p) ? p : `${import.meta.env.BASE_URL}${p.replace(/^\.\//, '')}`);

export default function About() {
  useEffect(() => {
    document.title = "About · Randy's Records";
    return () => (document.title = "Randy's Records");
  }, []);

  const specs = (about.specs || []).filter((s) => s.value);
  const bio = (about.bio || []).filter(Boolean);
  const now = (about.nowSpinning || []).filter((n) => n.title);
  const rotation = (about.rotation || []).filter(Boolean);

  return (
    <div className="listening about-page">
      <header className="listening__bar">
        <Masthead small />
      </header>
      <Tabs active="about" />

      <section className="about">
        <div className="about__cover">
          <div className="about__sleeve">
            <Vinyl className="about__vinyl" />
            <div className="about__photo">
              {about.photo ? (
                <img src={photoSrc(about.photo)} alt={isFill(about.photoAlt) ? '' : about.photoAlt} />
              ) : (
                <div className="about__photo-empty mono">
                  <span>Your photo here</span>
                  <small>public/about/me.jpg</small>
                </div>
              )}
            </div>
          </div>

          {specs.length > 0 && (
            <dl className="about__specs">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt className="mono">{s.label}</dt>
                  <dd>
                    <T>{s.value}</T>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="about__body">
          <span className="mono eyebrow">Side A · Liner notes about the artist</span>
          <h1>{about.name}</h1>
          {about.tagline && (
            <p className="lede">
              <T>{about.tagline}</T>
            </p>
          )}

          {bio.map((p, i) => (
            <p key={i} className="about__p">
              <T>{p}</T>
            </p>
          ))}

          {now.length > 0 && (
            <>
              <h2 className="about__h2">Now spinning</h2>
              <ol className="about__tracks">
                {now.map((n, i) => (
                  <li key={i}>
                    <span className="about__no mono">A{i + 1}</span>
                    <span>
                      <strong>
                        <T>{n.title}</T>
                      </strong>
                      {n.note && (
                        <span className="about__note">
                          <T>{n.note}</T>
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}

          {rotation.length > 0 && (
            <>
              <h2 className="about__h2">In heavy rotation</h2>
              <ul className="about__chips">
                {rotation.map((r, i) => (
                  <li key={i} className="mono">
                    <T>{r}</T>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="about__cta">
            <Link to="/" viewTransition className="mono">
              Browse the records ▶
            </Link>
            <Link to="/contact" viewTransition className="mono">
              Get in touch ▶
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
