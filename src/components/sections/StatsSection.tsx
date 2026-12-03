import { useEffect, useRef } from 'react';
import { BarChart3, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { STUDIO_STATS } from '../../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { SplitTextReveal } from '../SplitTextReveal';

const STAT_ICONS = [Layers, Sparkles, TrendingUp];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const counters = el.querySelectorAll<HTMLElement>('.stat-counter');

    if (prefersReducedMotion()) {
      counters.forEach((node) => {
        const target = Number(node.dataset.target || '0');
        const suffix = node.dataset.suffix || '';
        node.textContent = `${target}${suffix}`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kpi-card-anim',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );

      counters.forEach((node) => {
        const target = Number(node.dataset.target || '0');
        const suffix = node.dataset.suffix || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#000000] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D0D11] px-3.5 py-1 text-[11px] font-medium text-[#8E8E93]">
            <BarChart3 className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
            <span>Key Performance Indicators</span>
          </div>
          <SplitTextReveal
            as="h2"
            mode="word-mask"
            text="Numbers That Just Make Sense"
            className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STUDIO_STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={stat.id}
                className="kpi-card-anim studio-card relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl p-8 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full bg-white/[0.04] blur-2xl"
                />

                <div className="relative z-10 mt-4">
                  <div
                    className="stat-counter font-display text-6xl font-semibold tracking-[-0.04em] heading-silver-fade tabular-nums sm:text-7xl"
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                  >
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <SplitTextReveal
                    as="p"
                    mode="word-mask"
                    start="top 92%"
                    text={stat.headline}
                    className="mt-3 font-display text-lg font-medium text-white"
                  />
                  <SplitTextReveal
                    as="p"
                    mode="clip-mask"
                    start="top 92%"
                    delay={0.08}
                    text={stat.detail}
                    className="mx-auto mt-3 max-w-[260px] text-xs leading-relaxed text-[#8E8E93]"
                  />
                </div>

                <div className="relative z-10 mt-10 flex items-center justify-between pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium text-[#8E8E93]">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
