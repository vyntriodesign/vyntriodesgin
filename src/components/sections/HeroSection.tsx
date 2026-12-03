import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { HeroArchitectureDiagram } from '../HeroArchitectureDiagram';
import { SplitTextReveal } from '../SplitTextReveal';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const diagramRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-fade-in',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.25,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
        }
      );

      if (diagramRef.current) {
        gsap.fromTo(
          diagramRef.current,
          { y: 0, scale: 1 },
          {
            y: -28,
            scale: 0.985,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#000000] pt-32 pb-20 text-[#FFFFFF] sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#6366F1]/[0.08] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="hero-fade-in mb-5 inline-flex items-center gap-2 text-xs font-medium text-[#8E8E93]">
            <span>Vyntrio Design Studio</span>
            <span aria-hidden="true">·</span>
            <span>Bengaluru &amp; Global</span>
          </div>

          <h1 className="font-display text-[clamp(2.35rem,5.4vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
            <SplitTextReveal
              as="span"
              mode="char-split"
              triggerOnMount
              delay={0.08}
              stagger={0.015}
              text="We Build Digital Experiences"
              className="block"
            />
            <SplitTextReveal
              as="span"
              mode="char-split"
              triggerOnMount
              delay={0.28}
              stagger={0.015}
              textGradient
              text="That Move Brands Forward."
              className="block"
            />
          </h1>

          <SplitTextReveal
            as="p"
            mode="word-mask"
            triggerOnMount
            delay={0.42}
            stagger={0.03}
            text="We design and develop distinctive digital experiences that turn ambitious ideas into unforgettable online destinations."
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#8E8E93] sm:text-base"
          />

          <div className="hero-fade-in mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBooking}
              data-cursor="pointer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition-opacity hover:opacity-90"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <Link
              to="/works"
              data-cursor="pointer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0D0D12] px-6 py-3 text-xs font-medium text-white transition-colors hover:border-white/35 hover:bg-[#14141B]"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8E8E93]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div ref={diagramRef} className="hero-fade-in mt-14 sm:mt-16">
          <HeroArchitectureDiagram onSelectHub={onOpenBooking} />
        </div>
      </div>
    </section>
  );
}
