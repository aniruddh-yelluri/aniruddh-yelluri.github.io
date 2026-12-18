import { useEffect, useRef, useState } from 'react';
import { SITE_META } from '../data/portfolioData';

export function withBase(baseUrl, path) {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

const marks = {
  GitHub: <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.16c-3.24.7-3.93-1.37-3.93-1.37-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.8 2.74 1.28 3.41.98.1-.76.41-1.28.75-1.58-2.58-.3-5.3-1.3-5.3-5.75 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.32 3.2 1.19a11 11 0 0 1 5.8 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.45-5.31 5.74.42.36.79 1.07.79 2.16v3.19c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />,
  X: <path fillRule="evenodd" d="M1 2h6.6l5.6 7.5L19.7 2H22l-7.7 8.9L23 22h-6.6l-6.1-8.1L3.2 22H1l8.3-9.5ZM4.2 3.6l13 16.8h2.5L6.9 3.6Z" />,
  LinkedIn: <path fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4 9v11h3.3V9Zm1.65-5.4a1.94 1.94 0 1 0 0 3.88 1.94 1.94 0 0 0 0-3.88ZM9.5 9v11h3.3v-5.5c0-3.5 4-3.7 4-.2V20H20v-6.6c0-5.5-5.4-5.7-7.3-3V9Z" />,
};

export function SocialIcon({ name }) {
  return <svg className="social-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{marks[name]}</svg>;
}

export function SiteHeader({ baseUrl, isHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const anchorHref = (hash) => (isHome ? hash : `${withBase(baseUrl, '')}${hash}`);
  const cvHref = withBase(baseUrl, SITE_META.cvPath);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a href={withBase(baseUrl, '')} className="brand" aria-label="Aniruddh Yelluri home">
          <img
            src={withBase(baseUrl, 'github-profile.webp')}
            width={30}
            height={30}
            alt=""
            className="avatar-mark"
          />
          <span className="brand__name">{SITE_META.name}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__desktop">
            <li><a href={anchorHref('#systems')}>Systems</a></li>
            <li><a href={anchorHref('#robotics')}>Robotics &amp; OSS</a></li>
            <li><a href={anchorHref('#arsenal')}>Stack</a></li>
            <li>
              <a href={cvHref} target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            </li>
            <li><a href={anchorHref('#contact')}>Contact</a></li>
          </ul>

          <div className="site-nav__mobile-bar">
            <a href={cvHref} target="_blank" rel="noreferrer" className="nav-pill">
              Resume ↗
            </a>
            <a href={anchorHref('#contact')} className="nav-pill">
              Contact
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="nav-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </div>

      <div id="mobile-nav-drawer" className="mobile-drawer" hidden={!menuOpen}>
        <ul className="wrap mobile-drawer__list">
          <li>
            <a href={anchorHref('#systems')} onClick={() => setMenuOpen(false)}>
              Systems
            </a>
          </li>
          <li>
            <a href={anchorHref('#robotics')} onClick={() => setMenuOpen(false)}>
              Robotics &amp; OSS
            </a>
          </li>
          <li>
            <a href={anchorHref('#arsenal')} onClick={() => setMenuOpen(false)}>
              Stack
            </a>
          </li>
        </ul>
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" data-scroll-progress />
      </div>
    </header>
  );
}

export function SiteFooter({ baseUrl }) {
  const [copied, setCopied] = useState(false);
  const [copyNote, setCopyNote] = useState('');
  const emailRef = useRef(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SITE_META.email);
        setCopied(true);
        setCopyNote(`Copied ${SITE_META.email}`);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const el = emailRef.current;
      let ok = false;
      if (el && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try {
          ok = document.execCommand('copy');
        } catch {
          ok = false;
        }
      }
      setCopied(ok);
      setCopyNote(ok ? `Copied ${SITE_META.email}` : 'Email selected - press Ctrl+C');
    }

    window.setTimeout(() => {
      setCopied(false);
      setCopyNote('');
    }, 3200);
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="wrap site-footer__inner">
        <div className="site-footer__content" data-reveal>
          <h2 className="site-footer__heading">
            Working on inference, agent evals or physical AI?
          </h2>
          <p className="site-footer__sub">
            I’m open to remote research and engineering internships.
          </p>

          <div className="site-footer__email-row">
            <a
              ref={emailRef}
              href={`mailto:${SITE_META.email}`}
              className="email-link"
            >
              {SITE_META.email}
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${SITE_META.email}`}
            >
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span className="copy-feedback" role="status" aria-live="polite">
              {copyNote}
            </span>
          </div>

          <ul className="site-footer__links" aria-label="External profiles and Resume">
            <li>
              <a href={SITE_META.github} target="_blank" rel="noreferrer">
                <SocialIcon name="GitHub" /> GitHub ↗
              </a>
            </li>
            <li>
              <a href={SITE_META.linkedin} target="_blank" rel="noreferrer">
                <SocialIcon name="LinkedIn" /> LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={SITE_META.x} target="_blank" rel="noreferrer">
                <SocialIcon name="X" /> X ↗
              </a>
            </li>
            <li>
              <a href={withBase(baseUrl, SITE_META.cvPath)} target="_blank" rel="noreferrer">
                Resume (PDF) ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="site-footer__tail">
          <div className="site-footer__seal">
            <img
              src={withBase(baseUrl, 'github-profile.webp')}
              width={36}
              height={36}
              alt=""
              loading="lazy"
              className="avatar-mark"
            />
            <span className="site-footer__colophon">
              Aniruddh Yelluri
            </span>
          </div>
          <a href="#top" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
