import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../components/SectionHead';
import ProjectVisual from '../components/ProjectVisual';
import './Projects.css';

const PROJECTS = [
  {
    title: 'Jarvis AI Assistant',
    desc: 'A next-generation voice & gesture-controlled AI assistant built with Python, MediaPipe and Gemini AI. Features real-time hand gesture recognition to control YouTube, intelligent voice commands, and a custom-built GUI.',
    tags: ['Python', 'MediaPipe', 'Gemini AI', 'OpenCV'],
    github: 'https://github.com/Gokulmg123/updatedjarvis',
    visual: 'ai',
  },
  {
    title: 'AI Job Discovery Agent',
    desc: 'An AI-powered job discovery platform aggregating 8 active job sources to deliver personalised opportunities based on user profiles. Features persistent memory for preferences and history, automated scheduling, application tracking, email notifications, and Gemini-powered resume parsing and tailoring.',
    tags: ['Python', 'FastAPI', 'SQLite', 'Google Gemini'],
    github: 'https://github.com/Gokulmg123',
    visual: 'job',
  },
  {
    title: 'Smart Student Monitoring',
    desc: 'A comprehensive academic monitoring system designed to streamline tracking and management of student academic performance. Provides educators with powerful tools to monitor progress.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/Gokulmg123/studentprogressmonitor',
    visual: 'dashboard',
    image: '/Screenshot 2026-01-26 172453.png',
  },
  {
    title: 'Quotation Builder',
    desc: 'A responsive Flutter application to simplify creating professional product or service quotations. Features real-time calculations for discounts, tax, and totals.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/Gokulmg123/Smart-Product-Quotation-Builder',
    visual: 'quotation',
  },
  {
    title: 'Lyrico Music Player',
    desc: 'A feature-rich music player built with Flutter and Firebase, offering a stunning UI and an immersive listening experience.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/Gokulmg123/music-player',
    visual: 'music',
  },
  {
    title: 'Portfolio Website',
    desc: 'This futuristic portfolio — crafted with React, and a custom dark aesthetic design system with GSAP animations.',
    tags: ['React', 'CSS3', 'GSAP'],
    github: 'https://github.com/Gokulmg123/portfolio',
    visual: 'portfolio',
  },
  {
    title: 'Flappy Bird Clone',
    desc: 'A fun and challenging Flappy Bird game built with Flutter and Flame, featuring smooth gameplay and vibrant graphics.',
    tags: ['Flutter', 'Dart', 'Flame'],
    github: 'https://github.com/Gokulmg123/flappy',
    visual: 'game',
  },
  {
    title: 'Personal Diary App',
    desc: 'A simple and elegant personal diary app built with Flutter, allowing users to jot down their thoughts and memories in a secure and private environment.',
    tags: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/Gokulmg123/diaryapp',
    visual: 'diary',
  },
];

const FEATURED = PROJECTS[0];
const REST = PROJECTS.slice(1);

const PREVIEW_W = 320;
const PREVIEW_H = 210;

export default function Projects() {
  const [preview, setPreview] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const listRef = useRef(null);

  const placePreview = (clientX, clientY) => {
    const pad = 16;
    const x = Math.min(clientX + 24, window.innerWidth - PREVIEW_W - pad);
    const y = Math.min(
      Math.max(clientY - PREVIEW_H / 2, 88),
      window.innerHeight - PREVIEW_H - pad
    );

    setPosition({ x: Math.max(pad, x), y: Math.max(88, y) });
  };

  const showPreview = (project, clientX, clientY) => {
    setPreview(project);
    placePreview(clientX, clientY);
  };

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead
          id="projects-title"
          label="work"
          title="Selected deployments"
          note="Eight deployments across AI, web, and mobile."
        />

        <a
          className="project-featured"
          href={FEATURED.github}
          target="_blank"
          rel="noopener noreferrer"
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
            event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
          }}
          data-reveal
        >
          <div className="project-featured__media">
            <ProjectVisual
              type={FEATURED.visual}
              title={FEATURED.title}
              image={FEATURED.image}
            />
          </div>

          <div className="project-featured__info">
            <span className="label">featured / 01</span>
            <h3 className="project-featured__title">{FEATURED.title}</h3>
            <p className="project-featured__desc">{FEATURED.desc}</p>

            <ul className="project-featured__tags" aria-label="Technology stack">
              {FEATURED.tags.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>

            <span className="project-featured__link">
              View source
              <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </span>
          </div>
        </a>

        <div
          className="projects__index"
          ref={listRef}
          onMouseMove={(event) => {
            if (preview) placePreview(event.clientX, event.clientY);
          }}
          onMouseLeave={() => setPreview(null)}
          data-reveal-group
        >
          {REST.map((project, index) => (
            <a
              className="project-row"
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal-item
              onMouseEnter={(event) => showPreview(project, event.clientX, event.clientY)}
              onFocus={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                showPreview(project, rect.right, rect.top + rect.height / 2);
              }}
              onBlur={() => setPreview(null)}
            >
              <span className="project-row__num">
                {String(index + 2).padStart(2, '0')}
              </span>

              <span className="project-row__main">
                <span className="project-row__title">{project.title}</span>
                <span className="project-row__tags">{project.tags.join(' / ')}</span>
              </span>

              <span className="project-row__desc">{project.desc}</span>

              <ArrowUpRight
                className="project-row__arrow"
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        <div className="projects__more">
          <a
            href="https://github.com/Gokulmg123"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--quiet"
          >
            View all repositories
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className={`projects__preview${preview ? ' is-visible' : ''}`}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
        aria-hidden="true"
      >
        {preview && (
          <ProjectVisual
            type={preview.visual}
            title={preview.title}
            image={preview.image}
            compact
          />
        )}
      </div>
    </section>
  );
}
