import { useEffect, useRef, useState } from 'react';
import { Menu, X, Github, ArrowUpRight } from 'lucide-react';
import { scrollToId, lockScroll, unlockScroll } from '../lib/scroll';
import './Navbar.css';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'achievements', label: 'Record' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact'];

export default function Navbar() {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const update = () => {
      const y = window.scrollY;
      const marker = y + window.innerHeight * 0.35;
      let current = 'hero';

      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = id;
        }
      });

      setActive(current);
      setScrolled(y > 8);

      if (reduce) {
        setHidden(false);
      } else if (openRef.current) {
        setHidden(false);
      } else if (y > 160 && y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4 || y < 80) {
        setHidden(false);
      }

      lastY = y;
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.activeElement;
    lockScroll();

    const menu = menuRef.current;
    const focusables = menu ? Array.from(menu.querySelectorAll('a, button')) : [];
    focusables[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab' || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlockScroll();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);

  const go = (id) => {
    setHidden(false);
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToId(id), 60);
      return;
    }
    scrollToId(id);
  };

  const navClass = [
    'nav',
    scrolled ? 'is-scrolled' : '',
    hidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={navClass}>
      <div className="container nav__inner">
        <a
          className="nav__brand"
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            go('hero');
          }}
          aria-label="Gokul MG — back to top"
        >
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__name">Gokul MG</span>
          <span className="nav__version">v.2026</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.id}
              className="nav__link"
              href={`#${link.id}`}
              aria-current={active === link.id ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <span className="nav__status">
            <span className="status-dot" aria-hidden="true" />
            Open to work
          </span>

          <a
            className="nav__icon-link"
            href="https://github.com/Gokulmg123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <Github size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>

          <button
            type="button"
            ref={toggleRef}
            className="nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => {
              setHidden(false);
              setOpen((value) => !value);
            }}
          >
            {open ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      </header>

      {open && (
        <div className="nav-overlay" id="mobile-menu" ref={menuRef}>
          <div className="nav-overlay__top">
            <span className="label">menu</span>
            <button
              type="button"
              className="nav-overlay__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="nav-overlay__links" aria-label="Mobile">
            {LINKS.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                style={{ '--i': index }}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.id);
                }}
              >
                <span className="nav-overlay__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="nav-overlay__label">{link.label}</span>
                <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="nav-overlay__foot">
            <a href="mailto:gokulmg752@gmail.com">gokulmg752@gmail.com</a>
            <div className="nav-overlay__socials">
              <a href="https://github.com/Gokulmg123" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/gokul-m-g-838797362/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
