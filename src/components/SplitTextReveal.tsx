import { useEffect, useMemo, useRef } from 'react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';

export type SplitRevealMode = 'word-mask' | 'char-split' | 'clip-mask';

interface SplitTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  mode?: SplitRevealMode;
  className?: string;
  textGradient?: boolean;
  triggerOnMount?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

export function SplitTextReveal({
  text,
  as: Tag = 'p',
  mode = 'word-mask',
  className = '',
  textGradient = false,
  triggerOnMount = false,
  delay = 0,
  stagger,
  duration,
  start = 'top 88%',
}: SplitTextRevealProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const hasGradient = textGradient || className.includes('heading-silver-fade');
  const outerClassName = hasGradient
    ? className.replace('heading-silver-fade', '').trim()
    : className;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      const targets = el.querySelectorAll('.split-target');
      gsap.set(targets, { yPercent: 0, y: 0, opacity: 1, rotateX: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      return;
    }

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('.split-target');
      if (!targets.length) return;

      const scrollTriggerConfig = triggerOnMount
        ? undefined
        : {
            trigger: el,
            start,
            once: true,
          };

      if (mode === 'clip-mask') {
        gsap.fromTo(
          targets,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            y: 26,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            opacity: 1,
            duration: duration ?? 0.95,
            delay,
            ease: EASE_EDITORIAL,
            scrollTrigger: scrollTriggerConfig,
          }
        );
      } else if (mode === 'char-split') {
        gsap.fromTo(
          targets,
          {
            yPercent: 118,
            opacity: 0,
            rotateX: -22,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: duration ?? 0.82,
            delay,
            stagger: stagger ?? 0.018,
            ease: EASE_EDITORIAL,
            scrollTrigger: scrollTriggerConfig,
          }
        );
      } else {
        // word-mask
        gsap.fromTo(
          targets,
          {
            yPercent: 118,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: duration ?? 0.88,
            delay,
            stagger: stagger ?? 0.045,
            ease: EASE_EDITORIAL,
            scrollTrigger: scrollTriggerConfig,
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, mode, triggerOnMount, delay, stagger, duration, start]);

  if (mode === 'clip-mask') {
    const inlineBlockFix = Tag === 'span' ? 'inline-block' : '';
    return (
      <Tag
        ref={rootRef as React.RefObject<never>}
        aria-label={text}
        className={`overflow-hidden py-[0.08em] -my-[0.08em] ${inlineBlockFix} ${outerClassName}`}
      >
        <span
          aria-hidden="true"
          className={`split-target block will-change-transform ${
            hasGradient ? 'heading-silver-fade' : ''
          }`}
        >
          {text}
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      aria-label={text}
      className={outerClassName}
    >
      <span aria-hidden="true" className="inline">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
            {mode === 'char-split' ? (
              <span className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]">
                {Array.from(word).map((char, cIdx) => (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    className={`split-target inline-block will-change-transform ${
                      hasGradient ? 'heading-silver-fade' : ''
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ) : (
              <span className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]">
                <span
                  className={`split-target inline-block will-change-transform ${
                    hasGradient ? 'heading-silver-fade' : ''
                  }`}
                >
                  {word}
                </span>
              </span>
            )}
            {wIdx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </Tag>
  );
}
