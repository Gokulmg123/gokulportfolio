import { ArrowUp } from 'lucide-react';
import { scrollToId } from '../lib/scroll';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__mark" aria-hidden="true" />
          <span className="footer__name">Gokul MG</span>
          <span className="footer__role">Full-stack developer</span>
        </div>

        <div className="footer__meta">
          <span>© {new Date().getFullYear()} Gokul MG</span>
          <span>Kerala, India</span>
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
          <a href="mailto:gokulmg752@gmail.com">Email</a>
        </div>

        <button type="button" className="footer__top" onClick={() => scrollToId('hero')}>
          Back to top
          <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
