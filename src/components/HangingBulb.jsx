import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useTheme } from '../context/useTheme';
import './HangingBulb.css';

const BASE_WIDTH = 120;
const WIRE_LENGTH = 96;
const CORD_LENGTH = 42;
const PULL_THRESHOLD = 44;
const MAX_PULL = 88;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const ELEMENTS = (refs) =>
  [refs.rig, refs.wire, refs.bulb, refs.cord, refs.handle, refs.flash].filter(Boolean);

export default function HangingBulb() {
  const { theme, toggle } = useTheme();
  const isOn = theme === 'light';

  const rootRef = useRef(null);
  const rigRef = useRef(null);
  const wireRef = useRef(null);
  const bulbRef = useRef(null);
  const cordRef = useRef(null);
  const handleRef = useRef(null);
  const flashRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduce, setReduce] = useState(false);

  const settersRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startY: 0,
    anchorX: 0,
    scale: 1,
    pull: 0,
    angle: 0,
  });
  const readyRef = useRef(false);
  const suppressClickRef = useRef(false);
  const flashTimerRef = useRef(0);
  const clickTimerRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const refs = {
      rig: rigRef.current,
      wire: wireRef.current,
      bulb: bulbRef.current,
      cord: cordRef.current,
      handle: handleRef.current,
      flash: flashRef.current,
    };
    if (!refs.rig || !refs.wire || !refs.bulb || !refs.cord || !refs.handle) return undefined;

    gsap.set(refs.rig, { xPercent: -50, y: 0, rotation: 0, transformOrigin: '50% 0%' });
    gsap.set(refs.wire, { scaleY: 1, transformOrigin: '50% 0%' });
    gsap.set(refs.bulb, { y: 0 });
    gsap.set(refs.cord, { y: 0, scaleY: 1, transformOrigin: '50% 0%' });
    gsap.set(refs.handle, { y: 0 });

    settersRef.current = {
      rotation: gsap.quickSetter(refs.rig, 'rotation', 'deg'),
      wire: gsap.quickSetter(refs.wire, 'scaleY'),
      bulb: gsap.quickSetter(refs.bulb, 'y', 'px'),
      cordY: gsap.quickSetter(refs.cord, 'y', 'px'),
      cord: gsap.quickSetter(refs.cord, 'scaleY'),
      handle: gsap.quickSetter(refs.handle, 'y', 'px'),
    };

    return () => {
      gsap.killTweensOf(ELEMENTS(refs));
      window.clearTimeout(flashTimerRef.current);
      window.clearTimeout(clickTimerRef.current);
    };
  }, []);

  const applyDrag = (pull, angle) => {
    const setters = settersRef.current;
    if (!setters) return;

    const dip = pull * 0.34;
    const extend = pull - dip;

    setters.rotation(angle);
    setters.wire(1 + dip / WIRE_LENGTH);
    setters.bulb(dip);
    setters.cordY(dip);
    setters.cord(1 + extend / CORD_LENGTH);
    setters.handle(pull);
  };

  const updateReady = (value) => {
    if (readyRef.current === value) return;
    readyRef.current = value;
    setReady(value);
  };

  const suppressNextClick = () => {
    suppressClickRef.current = true;
    window.clearTimeout(clickTimerRef.current);
    clickTimerRef.current = window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
  };

  const playFlash = (turningOn) => {
    const root = rootRef.current;
    const flash = flashRef.current;
    if (!root || !flash) return;

    root.classList.add('is-flashing');
    window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => root.classList.remove('is-flashing'), 720);

    if (reduce) return;

    gsap.killTweensOf(flash);
    gsap.fromTo(
      flash,
      { opacity: turningOn ? 0.8 : 0.4, scale: turningOn ? 0.55 : 0.8 },
      { opacity: 0, scale: turningOn ? 1.65 : 1.2, duration: 0.72, ease: 'power2.out' }
    );

    if (bulbRef.current) {
      gsap.fromTo(
        bulbRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.46, ease: 'back.out(2.2)', clearProps: 'scale' }
      );
    }
  };

  const activate = () => {
    const turningOn = theme === 'dark';
    toggle();
    playFlash(turningOn);
  };

  const finishDrag = (event, cancelled) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    drag.active = false;
    if (event && handleRef.current?.hasPointerCapture(event.pointerId)) {
      handleRef.current.releasePointerCapture(event.pointerId);
    }

    setDragging(false);
    updateReady(false);
    suppressNextClick();

    const refs = {
      rig: rigRef.current,
      wire: wireRef.current,
      bulb: bulbRef.current,
      cord: cordRef.current,
      handle: handleRef.current,
      flash: flashRef.current,
    };

    if (reduce) {
      applyDrag(0, 0);
    } else {
      gsap.killTweensOf(ELEMENTS(refs));
      gsap.to(refs.rig, { rotation: 0, duration: 0.92, ease: 'elastic.out(1, 0.42)' });
      gsap.to(refs.wire, { scaleY: 1, duration: 0.62, ease: 'power3.out' });
      gsap.to(refs.bulb, { y: 0, duration: 0.92, ease: 'elastic.out(1, 0.52)' });
      gsap.to(refs.cord, { y: 0, scaleY: 1, duration: 0.62, ease: 'power3.out' });
      gsap.to(refs.handle, { y: 0, duration: 0.92, ease: 'elastic.out(1, 0.48)' });
    }

    const pull = drag.pull;
    drag.pull = 0;
    drag.angle = 0;

    if (!cancelled && (pull >= PULL_THRESHOLD || pull < 6)) activate();
  };

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const root = rootRef.current;
    if (!root) return;

    event.preventDefault();
    handleRef.current?.setPointerCapture(event.pointerId);

    const rect = root.getBoundingClientRect();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      anchorX: rect.left + rect.width / 2,
      scale: Math.max(rect.width / BASE_WIDTH, 0.5),
      pull: 0,
      angle: 0,
    };

    setDragging(true);
    gsap.killTweensOf(
      ELEMENTS({
        rig: rigRef.current,
        wire: wireRef.current,
        bulb: bulbRef.current,
        cord: cordRef.current,
        handle: handleRef.current,
        flash: flashRef.current,
      })
    );
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;
    event.preventDefault();

    const rawPull = Math.max(0, event.clientY - drag.startY);
    const pull = clamp(rawPull / drag.scale, 0, MAX_PULL);
    const angle = clamp(((event.clientX - drag.anchorX) / drag.scale) * 0.07, -14, 14);

    drag.pull = pull;
    drag.angle = angle;
    applyDrag(pull, angle);
    updateReady(pull >= PULL_THRESHOLD);
  };

  const onClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    activate();
  };

  const rootClass = [
    'bulb-switch',
    isOn ? 'is-on' : '',
    dragging ? 'is-dragging' : '',
    ready ? 'is-ready' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass} ref={rootRef}>
      <div className="bulb-switch__rig" ref={rigRef}>
        <span className="bulb-switch__mount" aria-hidden="true" />
        <span className="bulb-switch__wire" ref={wireRef} aria-hidden="true" />
        <span className="bulb-switch__glow" aria-hidden="true" />

        <svg
          className="bulb-switch__bulb"
          ref={bulbRef}
          viewBox="0 0 64 82"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bulb-glass" x1="0" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="var(--bulb-glass-top)" />
              <stop offset="100%" stopColor="var(--bulb-glass-bottom)" />
            </linearGradient>
          </defs>
          <path
            className="bulb-switch__envelope"
            d="M32 4C21 4 13 12 13 23c0 8 4 13 9 19 2 3 3 6 3 10h14c0-4 1-7 3-10 5-6 9-11 9-19C51 12 43 4 32 4Z"
            fill="url(#bulb-glass)"
            stroke="var(--bulb-outline)"
            strokeWidth="1"
          />
          <path
            className="bulb-switch__filament"
            d="M25 52V34m14 18V34m-14 0 3.5 6 3.5-6 3.5 6 3.5-6"
            stroke="var(--bulb-filament)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="24" y="52" width="16" height="7" rx="2" fill="var(--bulb-base)" />
          <path
            d="M24 61h16M25 66h14M27 71h10"
            stroke="var(--bulb-outline)"
            strokeWidth="1"
          />
          <rect x="26" y="76" width="12" height="4" rx="1.5" fill="var(--bulb-base)" />
        </svg>

        <span className="bulb-switch__cord" ref={cordRef} aria-hidden="true">
          <span className="bulb-switch__cord-line" />
        </span>

        <button
          type="button"
          className="bulb-switch__handle"
          ref={handleRef}
          aria-pressed={isOn}
          aria-describedby="bulb-switch-instructions"
          aria-label={`Pull switch to turn ${isOn ? 'off' : 'on'} the light`}
          title={`Pull to switch to ${isOn ? 'dark' : 'light'} mode`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishDrag(event, false)}
          onPointerCancel={(event) => finishDrag(event, true)}
          onLostPointerCapture={(event) => finishDrag(event, true)}
          onClick={onClick}
        >
          <span className="bulb-switch__handle-top" aria-hidden="true" />
          <span className="bulb-switch__handle-grip" aria-hidden="true" />
        </button>
      </div>

      <span className="bulb-switch__flash" ref={flashRef} aria-hidden="true" />
      <span className="sr-only" id="bulb-switch-instructions">
        Drag the cord down or press Enter to switch lighting
      </span>
    </div>
  );
}
