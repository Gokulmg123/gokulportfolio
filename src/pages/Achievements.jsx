import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../components/SectionHead';
import './Achievements.css';

const CERTIFICATES = [
  {
    year: '2025',
    title: 'Flutter course',
    org: 'simplilearn',
    link: 'achievements/flutter certificate.pdf',
  },
  {
    year: '2024',
    title: 'YIP 5.0 District Level Winner',
    org: 'KDISC',
    link: 'achievements/achivement 3.jpg.pdf',
  },
  {
    year: '2023',
    title: 'Python',
    org: 'Guvi',
    link: '/achievements/achievement 1.jpg',
  },
  {
    year: '2023',
    title: 'Ai for india',
    org: 'Guvi',
    link: '/achievements/achievement 2.jpg',
  },
  
  {
    year: '2025',
    title: 'Ai for all',
    org: 'Intel',
    link: 'achievements/Gokul MG_AI_APPRECIATE_CERTIFICATE.png',
  },
  {
    year: '2025',
    title: 'Introduction to prompt engineering',
    org: 'Linkedin',
    link: 'achievements/CertificateOfCompletion_Introduction to Prompt Engineering for Generative AI.pdf',
  },
];

const HOBBIES = ['Reading', 'Cricket', 'Gaming', 'Travel', 'Music'];

function HobbyIcon({ name }) {
  switch (name) {
    case 'Reading':
  return (
    <svg className="hobby-icon hobby-icon--reading" viewBox="0 0 64 64" aria-hidden="true">
      <ellipse className="hi-shadow" cx="32" cy="53" rx="15" ry="2" />

      <g className="hi-book">
        {/* Book cover */}
        <path
          className="hi-cover"
          d="M32 24 C26 18 17 18 12 21 V43 C19 40 26 41 32 47 C38 41 45 40 52 43 V21 C47 18 38 18 32 24Z"
        />

        {/* Book spine */}
        <path className="hi-accent hi-spine" d="M32 24 V47" />

        {/* Left pages */}
        <g className="hi-page hi-page--left">
          <path className="hi-faint" d="M17 27 C21 26 25 27 28 30 M17 33 C21 32 25 33 28 36" />
        </g>

        {/* Right pages */}
        <g className="hi-page hi-page--right">
          <path className="hi-faint" d="M47 27 C43 26 39 27 36 30 M47 33 C43 32 39 33 36 36" />
        </g>
      </g>

      {/* Floating reading sparkles */}
      <g className="hi-sparkles">
        <path className="hi-accent" d="M15 13 V18 M12.5 15.5 H17.5" />
        <path className="hi-faint" d="M49 12 V16 M47 14 H51" />
      </g>

      <line className="hi-faint" x1="14" y1="53" x2="50" y2="53" />
    </svg>
  );
    case 'Cricket':
      return (
        <svg className="hobby-icon hobby-icon--cricket" viewBox="0 0 64 64" aria-hidden="true">
          <line className="hi-faint" x1="13" y1="52" x2="51" y2="52" />
          <g className="hi-bat">
            <line x1="45" y1="10" x2="41" y2="23" />
            <rect x="36.5" y="21" width="9" height="30" rx="3" />
          </g>
          <circle className="hi-fill-accent hi-ball" cx="16" cy="36" r="4" />
        </svg>
      );
    case 'Gaming':
      return (
        <svg className="hobby-icon hobby-icon--gaming" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="6" y="22" width="52" height="24" rx="12" />
          <path d="M19 34h7M22.5 30.5v7" />
          <circle className="hi-fill-accent hi-btn hi-btn--a" cx="42" cy="30" r="2.6" />
          <circle className="hi-fill-accent hi-btn hi-btn--b" cx="48" cy="37" r="2.6" />
        </svg>
      );
    case 'Travel':
      return (
        <svg className="hobby-icon hobby-icon--travel" viewBox="0 0 64 64" aria-hidden="true">
          <path className="hi-faint hi-trail" d="M8 49c11-1 20-4 28-9" strokeDasharray="2 4" />
          <g className="hi-plane">
            <path className="hi-accent" d="M22 40l32-24-11 32-6.5-12z" />
            <path d="M36.5 36L44 32" />
          </g>
        </svg>
      );
    case 'Music':
      return (
        <svg className="hobby-icon hobby-icon--music" viewBox="0 0 64 64" aria-hidden="true">
          <g className="hi-radio">
            <rect x="8" y="27" width="30" height="21" rx="3" />
            <circle cx="19" cy="37.5" r="6" />
            <circle className="hi-fill-accent" cx="19" cy="37.5" r="1.6" />
            <line className="hi-faint" x1="31" y1="32.5" x2="35" y2="32.5" />
            <line className="hi-faint" x1="31" y1="37" x2="35" y2="37" />
            <line className="hi-faint" x1="31" y1="41.5" x2="35" y2="41.5" />
            <line x1="35" y1="27" x2="41" y2="17" />
          </g>
          <g className="hi-waves">
            <path d="M44 33c2.5 2 2.5 6 0 8" />
            <path d="M49 30c4 4 4 10 0 14" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section achievements"
      aria-labelledby="achievements-title"
    >
      <div className="container">
        <SectionHead
          id="achievements-title"
          label="credentials"
          title="Certifications & recognition"
          note="Six verified programs across AI, web, and data."
        />

        <ul className="credentials" data-reveal-group>
          {CERTIFICATES.map((item) => {
            const content = (
              <>
                <span className="credential__year">{item.year}</span>
                <span className="credential__main">
                  <span className="credential__title">{item.title}</span>
                  <span className="credential__org">{item.org}</span>
                </span>
                {item.note ? (
                  <span className="credential__note">{item.note}</span>
                ) : (
                  <ArrowUpRight
                    className="credential__icon"
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                )}
              </>
            );

            return (
              <li key={item.title} data-reveal-item>
                {item.link ? (
                  <a
                    className="credential"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="credential credential--static">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="beyond" data-reveal>
          <div className="beyond__head">
            <span className="label">off the clock</span>
            <p>When I&apos;m not building, you&apos;ll find me here.</p>
          </div>

          <ul className="beyond__list">
            {HOBBIES.map((hobby, index) => (
              <li key={hobby}>
                <span className="beyond__num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="beyond__visual">
                  <HobbyIcon name={hobby} />
                </span>
                <span className="beyond__name">{hobby}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
