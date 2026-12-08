import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import HangingBulb from '../components/HangingBulb';
import SystemMap from '../components/SystemMap';
import { scrollToId } from '../lib/scroll';
import './Hero.css';

const STACK = [
  { label: 'React', node: 'ui' },
  { label: 'Flutter', node: 'ui' },
  { label: 'Python', node: 'ai' },
  { label: 'Node.js', node: 'api' },
  { label: 'Figma', node: 'tools' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const flightRef = useRef(null);
  const [mapActive, setMapActive] = useState('core');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canFly = window.matchMedia('(min-width: 1041px)').matches;
    const lines = gsap.utils.toArray('.system-map__lines line', section);
    const drawableLines = lines.filter((line) => line.getClientRects().length > 0);
    const coreBox = section.querySelector('.system-map__node--core .system-map__box');
    const coreLabel = section.querySelector('.system-map__node--core .system-map__label');
    const outerBoxes = gsap.utils.toArray(
      '.system-map__node:not(.system-map__node--core) .system-map__box',
      section
    );
    const outerLabels = gsap.utils.toArray(
      '.system-map__node:not(.system-map__node--core) .system-map__label',
      section
    );
    const mark = section.querySelector('.hero__title-mark');
    const flight = flightRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          if (drawableLines.length) {
            gsap.set(drawableLines, { clearProps: 'strokeDasharray,strokeDashoffset' });
          }
          gsap.set(flight, { opacity: 0 });
        },
      });

      gsap.set('.hero__grid', { opacity: 0 });
      gsap.set('.system-map', { opacity: 0, y: 8 });
      gsap.set('.system-map__head', { opacity: 0 });
      gsap.set('.hero__kicker', { opacity: 0, y: 8 });
      gsap.set('.hero__title-line > span', { yPercent: 112 });
      gsap.set('.hero__title-mark', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.hero__role, .hero__lead', { opacity: 0, y: 12 });
      gsap.set('.hero__actions > *', { opacity: 0, y: 12 });
      gsap.set('.hero__stack li', { opacity: 0, y: 8 });
      gsap.set(coreBox, { scale: 0.4, opacity: 0 });
      gsap.set(coreLabel, { opacity: 0 });
      gsap.set(outerBoxes, { scale: 0.6, opacity: 0 });
      gsap.set(outerLabels, { opacity: 0 });
      gsap.set('.system-map__readout', { opacity: 0, y: 6 });
      gsap.set('.hero__strip', { opacity: 0, y: 8 });
      gsap.set(flight, { opacity: 0 });

      drawableLines.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      });

      tl.to('.hero__grid', { opacity: 0.4, duration: 0.8, ease: 'power2.out' }, 0)
        .to('.system-map', { opacity: 1, y: 0, duration: 0.5 }, 0.1)
        .to('.system-map__head', { opacity: 1, duration: 0.35 }, 0.2)
        .to('.hero__kicker', { opacity: 1, y: 0, duration: 0.45 }, 0.1)
        .to('.hero__title-line > span', { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0.15)
        .to('.hero__role', { opacity: 1, y: 0, duration: 0.45 }, 0.55)
        .to('.hero__lead', { opacity: 1, y: 0, duration: 0.45 }, 0.63)
        .to('.hero__actions > *', { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 }, 0.72)
        .to('.hero__stack li', { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 }, 0.82)
        .to(coreBox, { scale: 1, opacity: 1, duration: 0.45 }, 0.35)
        .to(coreLabel, { opacity: 1, duration: 0.3 }, 0.55);

      drawableLines.forEach((line, index) => {
        tl.to(
          line,
          { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' },
          0.45 + index * 0.08
        );
      });

      tl.to(outerBoxes, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.06 }, 0.55)
        .to(outerLabels, { opacity: 1, duration: 0.3, stagger: 0.06 }, 0.62)
        .to('.system-map__readout', { opacity: 1, y: 0, duration: 0.4 }, 0.95)
        .to('.hero__strip', { opacity: 1, y: 0, duration: 0.5 }, 1.2);

      if (canFly && flight && mark && coreBox) {
        tl.call(
          () => {
            const heroRect = section.getBoundingClientRect();
            const coreRect = coreBox.getBoundingClientRect();
            const size = 12;

            gsap.set(flight, {
              x: coreRect.left - heroRect.left + coreRect.width / 2 - size / 2,
              y: coreRect.top - heroRect.top + coreRect.height / 2 - size / 2,
              scale: coreRect.width / size,
              opacity: 1,
              transformOrigin: 'center center',
            });
          },
          null,
          1.05
        );

        tl.to(
          flight,
          {
            x: () => {
              const heroRect = section.getBoundingClientRect();
              const markRect = mark.getBoundingClientRect();
              return markRect.left - heroRect.left + (mark.offsetWidth || markRect.width) / 2 - 6;
            },
            y: () => {
              const heroRect = section.getBoundingClientRect();
              const markRect = mark.getBoundingClientRect();
              return markRect.top - heroRect.top + markRect.height / 2 - 6;
            },
            scale: () => (mark.offsetWidth || 12) / 12,
            duration: 0.55,
            ease: 'power3.inOut',
          },
          1.1
        )
          .to(flight, { opacity: 0, duration: 0.12 }, 1.6)
          .to(mark, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 1.58);
      } else {
        tl.to(mark, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, 1.05);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <span className="hero__mark-flight" ref={flightRef} aria-hidden="true" />
      <HangingBulb />

      <div className="container hero__inner">
        <div className="hero__main">
          <div className="hero__intro">
            <p className="hero__kicker">
              <span className="status-dot" aria-hidden="true" />
              Available for opportunities
            </p>

            <h1 className="hero__title" id="hero-title">
              <span className="hero__title-line">
                <span>Gokul</span>
              </span>
              <span className="hero__title-line">
                <span>
                  MG
                  <span className="hero__title-mark" aria-hidden="true" />
                </span>
              </span>
            </h1>

            <p className="hero__role">
              Full-stack developer <span aria-hidden="true">×</span> AI/ML tinkerer
            </p>

            <p className="hero__lead">
              Computer Science postgraduate from Kerala, building scalable applications and intelligent
              systems that make a real impact.
            </p>

            <div className="hero__actions">
              <a
                className="btn btn--primary"
                href="#projects"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId('projects');
                }}
              >
                View deployments
                <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <a
                className="btn btn--ghost"
                href="/Gokul_M%20G_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download résumé
                <Download size={16} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>

            <ul
              className="hero__stack"
              aria-label="Core technologies"
              onMouseLeave={() => setMapActive('core')}
            >
              {STACK.map((item) => (
                <li key={item.label}>
                  <a
                    className="hero__stack-link"
                    href="#skills"
                    onMouseEnter={() => setMapActive(item.node)}
                    onFocus={() => setMapActive(item.node)}
                    onBlur={() => setMapActive('core')}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToId('skills');
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <SystemMap active={mapActive} onActiveChange={setMapActive} />
        </div>

        <div className="hero__strip">
          <div className="hero__fact">
            <span className="hero__fact-key">MSc</span>
            <span className="hero__fact-val">Computer Science · 2025–27</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-key">5+</span>
            <span className="hero__fact-val">Projects built</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-key">YIP 5.0</span>
            <span className="hero__fact-val">District Winner</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-key">∞</span>
            <span className="hero__fact-val">Curiosity &amp; drive</span>
          </div>

          <button
            type="button"
            className="hero__scroll"
            onClick={() => scrollToId('about')}
            aria-label="Scroll to the about section"
          >
            <span>Scroll</span>
            <ArrowDown size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
