import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { SplitTextReveal } from '../SplitTextReveal';

interface ServicesSectionProps {
  onOpenBooking: () => void;
}

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-row-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!openId || !sectionRef.current || prefersReducedMotion()) return;
    const panel = sectionRef.current.querySelector(`[data-panel="${openId}"]`);
    if (panel) {
      gsap.fromTo(
        panel,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: EASE_EDITORIAL }
      );
    }
  }, [openId]);

  return (
    <section ref={sectionRef} className="bg-[#000000] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="studio-card rounded-3xl p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                text="Capabilities"
                className="text-xs font-medium text-[#8E8E93]"
              />
              <SplitTextReveal
                as="h2"
                mode="char-split"
                textGradient
                text="Your Digital Powerhouse"
                className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
              />
            </div>
            <div className="lg:col-span-5">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                delay={0.12}
                text="From the first idea to the final interaction, we create digital experiences that help businesses stand out."
                className="text-sm leading-relaxed text-[#8E8E93]"
              />
            </div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {SERVICES.map((service) => {
              const isOpen = openId === service.id;
              return (
                <div key={service.id} className="service-row-item py-6 sm:py-7">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : service.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 text-left"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-10">
                      <span className="font-mono text-xs text-[#8E8E93] tabular-nums">
                        {service.index}
                      </span>
                      <SplitTextReveal
                        as="h3"
                        mode="word-mask"
                        start="top 92%"
                        text={service.title}
                        className="font-display text-xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl"
                      />
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors group-hover:border-white/35 group-hover:bg-white group-hover:text-black">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      data-panel={service.id}
                      className="mt-5 grid grid-cols-1 gap-6 pl-0 sm:pl-14 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[#8E8E93]">
                          {service.summary}
                        </p>
                        <p className="mt-3 text-xs font-medium text-white/90">{service.outcome}</p>
                      </div>

                      <div className="lg:col-span-5">
                        <ul className="grid grid-cols-1 gap-2 text-xs text-white/80 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <span aria-hidden="true" className="text-[#818CF8]">
                                ·
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-end lg:col-span-2 lg:justify-end">
                        <button
                          type="button"
                          onClick={onOpenBooking}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                        >
                          <span>Start</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
