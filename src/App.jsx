import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { registerLenis, scrollToId } from './lib/scroll';
import { ThemeProvider } from './context/ThemeProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';

import './index.css';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wrap each word of an element in an overflow-hidden mask so headings can
 * slide up from beneath their own baseline. Safe to call repeatedly.
 */
function splitWords(el) {
  const existing = el.querySelectorAll('.split-word__inner');
  if (existing.length) return Array.from(existing);

  const text = (el.textContent ?? '').trim();
  if (!text) return [];

  const fragment = document.createDocumentFragment();
  const inners = [];
  const words = text.split(/\s+/);

  words.forEach((word, index) => {
    const outer = document.createElement('span');
    outer.className = 'split-word';

    const inner = document.createElement('span');
    inner.className = 'split-word__inner';
    inner.textContent = word;

    outer.appendChild(inner);
    fragment.appendChild(outer);

    if (index < words.length - 1) {
      fragment.appendChild(document.createTextNode(' '));
    }

    inners.push(inner);
  });

  el.textContent = '';
  el.appendChild(fragment);
  el.dataset.splitReady = 'true';

  return inners;
}

export default function App() {
  const progressRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const setProgress = (value) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
      }
    };

    if (reduce) {
      const onScroll = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(total > 0 ? window.scrollY / total : 0);
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      overscroll: true,
    });

    registerLenis(lenis);

    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', ({ progress }) => setProgress(progress));

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-split]').forEach((el) => {
        const words = splitWords(el);
        if (!words.length) return;

        gsap.from(words, {
          yPercent: 118,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;

        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          }
        );
      });
    });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
      lenis.destroy();
      registerLenis(null);
      gsap.ticker.remove(raf);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const scrollToHash = () => {
      const target = window.location.hash.slice(1);
      if (!target) return;
      scrollToId(target, -88);
    };

    const timer = window.setTimeout(scrollToHash, 250);
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="app">
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Navbar />

        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
