import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const EASE_EDITORIAL = 'power4.out';
export const EASE_SMOOTH = 'power3.out';

/**
 * Reveal elements inside a container using GPU-composited transform + opacity.
 */
export function animateClipReveal(
  targets: gsap.TweenTarget,
  options?: {
    trigger?: gsap.DOMTarget;
    delay?: number;
    duration?: number;
    stagger?: number;
    y?: number;
    start?: string;
  }
) {
  if (prefersReducedMotion()) {
    gsap.set(targets, { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' });
    return null;
  }

  const {
    trigger,
    delay = 0,
    duration = 0.95,
    stagger = 0.08,
    y = 42,
    start = 'top 85%',
  } = options || {};

  return gsap.fromTo(
    targets,
    {
      y,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease: EASE_EDITORIAL,
      scrollTrigger: trigger
        ? {
            trigger,
            start,
            once: true,
          }
        : undefined,
    }
  );
}

/**
 * Reveal media containers via smooth inset clip-path aperture + subtle inner scale.
 */
export function animateMediaAperture(
  container: HTMLElement | null,
  imageEl?: HTMLElement | null,
  start = 'top 84%'
) {
  if (!container) return null;

  if (prefersReducedMotion()) {
    gsap.set(container, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    if (imageEl) gsap.set(imageEl, { scale: 1 });
    return null;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start,
      once: true,
    },
  });

  tl.fromTo(
    container,
    { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.35 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: 1.1,
      ease: EASE_EDITORIAL,
    }
  );

  if (imageEl) {
    tl.fromTo(
      imageEl,
      { scale: 1.12 },
      { scale: 1, duration: 1.3, ease: EASE_SMOOTH },
      0
    );
  }

  return tl;
}

/**
 * Scroll-scrubbed subtle vertical parallax using GPU transform only.
 */
export function animateScrubParallax(
  target: gsap.TweenTarget,
  trigger: gsap.DOMTarget,
  yPercent = -8
) {
  if (prefersReducedMotion()) return null;

  return gsap.fromTo(
    target,
    { yPercent: -yPercent * 0.5 },
    {
      yPercent: yPercent * 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    }
  );
}

export { gsap, ScrollTrigger };
