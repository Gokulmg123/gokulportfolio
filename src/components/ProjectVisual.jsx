import { Play, SkipBack, SkipForward } from 'lucide-react';
import './ProjectVisual.css';

const WAVE = [
  22, 38, 30, 54, 70, 46, 62, 84, 58, 40, 66, 90, 72, 48, 60, 82, 54, 36, 64, 78, 50, 30, 58, 74,
  44, 26, 48, 66, 38, 24, 52, 34,
];

function Bar({ title, meta }) {
  return (
    <div className="pv__bar">
      <span className="pv__mark" aria-hidden="true" />
      <span className="pv__title">{title}</span>
      <span className="pv__meta">{meta}</span>
    </div>
  );
}

function AiPreview() {
  return (
    <div className="pv-ai">
      <div className="pv-ai__top">
        <span className="pv-ai__state">
          <span className="status-dot" aria-hidden="true" />
          listening
        </span>
        <span className="pv-ai__meta">gemini · mediapipe</span>
      </div>

      <div className="pv-ai__wave" aria-hidden="true">
        {WAVE.map((height, index) => (
          <span key={index} style={{ '--h': `${height}%`, '--i': index }} />
        ))}
      </div>

      <div className="pv-ai__transcript">
        <p>
          <span aria-hidden="true">&gt;</span> open youtube
        </p>
        <p className="is-response">Opening YouTube…</p>
        <p>
          <span aria-hidden="true">&gt;</span> next video
        </p>
      </div>

      <div className="pv-ai__gesture">
        <span className="pv-ai__gesture-box" aria-hidden="true" />
        <span>gesture: swipe right</span>
      </div>
    </div>
  );
}

function JobPreview() {
  const matches = [
    { role: 'ML Engineer', meta: 'Remote · 96%' },
    { role: 'Backend Developer', meta: 'Hybrid · 89%' },
    { role: 'Python Developer', meta: 'On-site · 84%' },
  ];

  return (
    <div className="pv-job">
      <div className="pv-job__head">
        <span>matches / profile</span>
        <span className="pv-job__sources">
          <span className="status-dot" aria-hidden="true" />
          8 sources
        </span>
      </div>

      <div className="pv-job__list">
        {matches.map((job) => (
          <div className="pv-job__item" key={job.role}>
            <span className="pv-job__role">{job.role}</span>
            <span className="pv-job__meta">{job.meta}</span>
          </div>
        ))}
      </div>

      <div className="pv-job__foot">
        <span className="pv-job__bar" aria-hidden="true">
          <span />
        </span>
        <span>resume tailored by gemini</span>
      </div>
    </div>
  );
}

function DashboardPreview({ title, image }) {
  return (
    <div className="pv-dashboard">
      <img src={image} alt={`${title} admin dashboard`} loading="lazy" />
    </div>
  );
}

function QuotationPreview() {
  return (
    <div className="pv-quotation">
      <div className="pv-phone">
        <div className="pv-phone__screen">
          <div className="pv-phone__head">
            <span>Quotation</span>
            <span>#024</span>
          </div>
          <div className="pv-phone__rows">
            <div>
              <span>Design</span>
              <span>₹4,000</span>
            </div>
            <div>
              <span>Development</span>
              <span>₹12,000</span>
            </div>
            <div>
              <span>Discount</span>
              <span>−₹1,600</span>
            </div>
            <div>
              <span>Tax</span>
              <span>₹2,080</span>
            </div>
          </div>
          <div className="pv-phone__total">
            <span>Total</span>
            <span>₹16,480</span>
          </div>
          <div className="pv-phone__button">Generate PDF</div>
        </div>
      </div>
    </div>
  );
}

function MusicPreview() {
  return (
    <div className="pv-music">
      <div className="pv-music__art" aria-hidden="true">
        <span className="pv-music__vinyl" />
      </div>
      <div className="pv-music__info">
        <span className="pv-music__track">Passage</span>
        <span className="pv-music__artist">Lyrico · now playing</span>
        <div className="pv-music__progress" aria-hidden="true">
          <span />
        </div>
        <div className="pv-music__times">
          <span>1:24</span>
          <span>3:52</span>
        </div>
        <div className="pv-music__controls" aria-hidden="true">
          <SkipBack size={14} strokeWidth={1.6} />
          <span className="pv-music__play">
            <Play size={13} strokeWidth={1.8} />
          </span>
          <SkipForward size={14} strokeWidth={1.6} />
        </div>
      </div>
    </div>
  );
}

function PortfolioPreview() {
  return (
    <div className="pv-portfolio">
      <div className="pv-portfolio__nav">
        <span className="pv-portfolio__brand">Gokul MG</span>
        <span>about / work / contact</span>
      </div>
      <div className="pv-portfolio__hero">
        <span className="pv-portfolio__title">
          Gokul
          <br />
          MG
          <span className="pv-portfolio__mark" aria-hidden="true" />
        </span>
        <span className="pv-portfolio__meta">full-stack · AI</span>
      </div>
    </div>
  );
}

function GamePreview() {
  return (
    <div className="pv-game">
      <img src="/projects/flappy.jpg" alt="" aria-hidden="true" loading="lazy" />
      <div className="pv-game__hud">
        <span>score</span>
        <span>004</span>
      </div>
    </div>
  );
}

function DiaryPreview() {
  return (
    <div className="pv-diary">
      <div className="pv-diary__head">
        <span>Entries</span>
        <span>12</span>
      </div>
      <div className="pv-diary__list">
        <div className="is-active">
          <span>Today</span>
          <span>Untitled entry</span>
        </div>
        <div>
          <span>Yesterday</span>
          <span>Untitled entry</span>
        </div>
        <div>
          <span>12 Nov</span>
          <span>Untitled entry</span>
        </div>
      </div>
      <div className="pv-diary__compose">
        <span>New entry</span>
        <span>+</span>
      </div>
    </div>
  );
}

const TITLES = {
  ai: ['jarvis / voice session', 'python · mediapipe'],
  job: ['job-agent / matches', 'python · gemini'],
  dashboard: ['student-monitor / admin', 'react · node'],
  quotation: ['quotation-builder / mobile', 'flutter · firebase'],
  music: ['lyrico / player', 'flutter · firebase'],
  portfolio: ['portfolio / index', 'react · gsap'],
  game: ['flappy / run', 'flutter · flame'],
  diary: ['diary / entries', 'flutter · firebase'],
};

export default function ProjectVisual({ type, title, image, compact = false }) {
  const [barTitle, barMeta] = TITLES[type] ?? ['preview', ''];

  let content = null;

  switch (type) {
    case 'ai':
      content = <AiPreview />;
      break;
    case 'job':
      content = <JobPreview />;
      break;
    case 'dashboard':
      content = <DashboardPreview title={title} image={image} />;
      break;
    case 'quotation':
      content = <QuotationPreview />;
      break;
    case 'music':
      content = <MusicPreview />;
      break;
    case 'portfolio':
      content = <PortfolioPreview />;
      break;
    case 'game':
      content = <GamePreview />;
      break;
    case 'diary':
      content = <DiaryPreview />;
      break;
    default:
      content = null;
  }

  return (
    <div className={`pv pv--${type}${compact ? ' pv--compact' : ''}`}>
      <Bar title={barTitle} meta={barMeta} />
      <div className="pv__body">{content}</div>
    </div>
  );
}
