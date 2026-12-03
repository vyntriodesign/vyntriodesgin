import { useEffect, useRef } from 'react';
import { Layers } from 'lucide-react';
import { CapabilityPillar } from '../data/studioData';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/animations';
import { CapabilityVisual3D } from './CapabilityVisual3D';
import { SplitTextReveal } from './SplitTextReveal';

interface StackedStickyServicesProps {
  items: CapabilityPillar[];
}

export function StackedStickyServices({ items }: StackedStickyServicesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrimRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    const setupTriggers = (isDesktop: boolean) => {
      const slots = slotRefs.current.filter(Boolean) as HTMLDivElement[];
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      const scrims = scrimRefs.current.filter(Boolean) as HTMLDivElement[];

      slots.forEach((slot, idx) => {
        const card = cards[idx];
        const scrim = scrims[idx];
        const nextSlot = slots[idx + 1];
        const visualLayer = card?.querySelector<HTMLElement>('.capability-visual-layer');

        if (!card) return;

        // Subtle incoming parallax and scale on each card's visual artwork
        if (visualLayer) {
          gsap.fromTo(
            visualLayer,
            {
              scale: isDesktop ? 0.88 : 0.92,
              y: isDesktop ? 28 : 16,
              rotate: idx % 2 === 0 ? -3 : 3,
            },
            {
              scale: 1,
              y: 0,
              rotate: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: slot,
                start: 'top 95%',
                end: isDesktop ? 'top 140px' : 'top 100px',
                scrub: 0.65,
              },
            }
          );
        }

        // Overlap effect: when the NEXT sticky card rises over THIS sticky card,
        // scale down and gently dim this card while it remains pinned behind
        if (nextSlot && idx < slots.length - 1) {
          const targetScale = isDesktop ? 0.92 : 0.95;

          gsap.fromTo(
            card,
            { scale: 1 },
            {
              scale: targetScale,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlot,
                start: 'top 92%',
                end: isDesktop ? 'top 130px' : 'top 96px',
                scrub: 0.6,
              },
            }
          );

          if (scrim) {
            gsap.fromTo(
              scrim,
              { opacity: 0 },
              {
                opacity: 0.58,
                ease: 'none',
                scrollTrigger: {
                  trigger: nextSlot,
                  start: 'top 92%',
                  end: isDesktop ? 'top 130px' : 'top 96px',
                  scrub: 0.6,
                },
              }
            );
          }

          if (visualLayer) {
            gsap.to(visualLayer, {
              scale: 1.07,
              y: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlot,
                start: 'top 90%',
                end: isDesktop ? 'top 130px' : 'top 96px',
                scrub: 0.6,
              },
            });
          }
        }
      });

      ScrollTrigger.refresh();
    };

    mm.add('(min-width: 768px)', () => {
      setupTriggers(true);
    });

    mm.add('(max-width: 767px)', () => {
      setupTriggers(false);
    });

    return () => mm.revert();
  }, [items]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stacked-services-heading"
      className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Dialedweb About "Our Services / Accelerate Growth" header */}
      <div className="mb-14 flex flex-col items-center text-center sm:mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D0D11] px-3.5 py-1 text-[11px] font-medium text-[#8E8E93]">
          <Layers className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
          <SplitTextReveal as="span" mode="clip-mask" text="Our Services" />
        </div>

        <h2
          id="stacked-services-heading"
          className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
        >
          <SplitTextReveal
            as="span"
            mode="char-split"
            textGradient
            text="Accelerate Growth"
            className="block"
          />
        </h2>

        <SplitTextReveal
          as="p"
          mode="clip-mask"
          delay={0.12}
          text="End-to-end digital systems engineered to eliminate friction and elevate your brand."
          className="mt-3 max-w-md text-xs leading-relaxed text-[#8E8E93] sm:text-sm"
        />
      </div>

      {/* Stacked Sticky Cards Runway — NO overflow:hidden on ancestors */}
      <div className="relative pb-12 sm:pb-20">
        {items.map((pillar, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <div
              key={pillar.number}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              style={
                {
                  zIndex: idx + 1,
                  '--sticky-idx': idx,
                } as React.CSSProperties
              }
              className={`sticky top-[calc(76px+var(--sticky-idx)*14px)] md:top-[calc(88px+var(--sticky-idx)*24px)] ${
                isLast ? 'mb-0' : 'mb-14 sm:mb-24 lg:mb-[22vh]'
              }`}
            >
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group relative grid min-h-[430px] grid-cols-1 items-stretch gap-7 overflow-hidden rounded-3xl border border-white/[0.11] bg-gradient-to-b from-[#131317] via-[#0D0D11] to-[#08080A] p-6 shadow-[0_-24px_64px_rgba(0,0,0,0.88)] will-change-transform sm:min-h-[470px] sm:p-10 lg:h-[520px] lg:grid-cols-12 lg:gap-10 lg:p-12"
              >
                {/* Top specular edge highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                {/* Dimming scrim applied smoothly as next card overlaps */}
                <div
                  ref={(el) => {
                    scrimRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 rounded-3xl bg-[#000000] opacity-0"
                />

                <div className="relative z-10 flex flex-col justify-between lg:col-span-6">
                  <div>
                    <SplitTextReveal
                      as="h3"
                      mode="word-mask"
                      start="top 92%"
                      text={pillar.title}
                      className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
                    />
                    <SplitTextReveal
                      as="p"
                      mode="clip-mask"
                      start="top 92%"
                      delay={0.08}
                      text={pillar.description}
                      className="mt-5 max-w-lg text-sm leading-relaxed text-[#8E8E93] sm:text-base"
                    />
                  </div>

                  <div className="mt-8 pt-4 lg:mt-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] font-mono text-xs text-white/85 tabular-nums transition-colors duration-300 group-hover:border-white/35 group-hover:bg-white/[0.08]">
                      {pillar.number}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 h-[230px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060608] sm:h-[280px] lg:col-span-6 lg:h-full">
                  <CapabilityVisual3D type={pillar.visualType} />
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
