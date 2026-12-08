let lenisInstance = null;
let lockedOverflow = null;

export function registerLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToId(id, offset = -72) {
  const el = document.getElementById(id);
  if (!el) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (lenisInstance && !reduce) {
    lenisInstance.scrollTo(el, {
      offset,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top,
    behavior: reduce ? 'auto' : 'smooth',
  });
}

export function lockScroll() {
  if (lenisInstance) lenisInstance.stop();

  if (lockedOverflow === null) {
    lockedOverflow = document.documentElement.style.overflow;
  }

  document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  if (lenisInstance) lenisInstance.start();

  document.documentElement.style.overflow = lockedOverflow ?? '';
  lockedOverflow = null;
}
