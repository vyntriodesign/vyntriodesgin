import { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { SplitTextReveal } from './SplitTextReveal';

const Globe3D = lazy(() =>
  import('./Globe3D').then((m) => ({ default: m.Globe3D }))
);

interface FinalCTAProps {
  onOpenBooking?: () => void;
}

export function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.final-cta-card',
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#000000] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="final-cta-card studio-card relative grid grid-cols-1 items-center overflow-hidden rounded-3xl px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <SplitTextReveal
              as="h2"
              mode="char-split"
              text="Ready to Lead Your Industry?"
              className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl"
            />
            <SplitTextReveal
              as="p"
              mode="word-mask"
              delay={0.14}
              text="Have an ambitious idea? Let's turn it into an experience worth remembering."
              className="mt-4 max-w-md text-sm leading-relaxed text-[#8E8E93]"
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                data-cursor="pointer"
                className="inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pr-4 pl-5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
              >
                <span>Book a Call Today</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-white/35"
              >
                {STUDIO_INFO.email}
              </a>
            </div>
          </div>

          <div className="relative mt-10 h-[300px] w-full sm:h-[360px] lg:col-span-6 lg:mt-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <Globe3D />
            </Suspense>

            <div className="pointer-events-none absolute top-6 right-4 rounded-xl border border-white/15 bg-[#0D0D12]/90 px-3.5 py-2 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
                <MapPin className="h-3 w-3 text-[#818CF8]" aria-hidden="true" />
                <span>Bengaluru, India</span>
              </div>
              <p className="mt-0.5 text-[10px] text-[#8E8E93]">Serving clients worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
