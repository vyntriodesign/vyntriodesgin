import { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { animateScrubParallax, gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { SplitTextReveal } from '../SplitTextReveal';

const RobotSculpture3D = lazy(() =>
  import('../RobotSculpture3D').then((m) => ({ default: m.RobotSculpture3D }))
);

export function BloomVisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vision-reveal-item',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        }
      );

      if (stageRef.current) {
        animateScrubParallax(stageRef.current, el, -12);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#000000] py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-6">
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            text="About Vyntrio"
            className="text-xs font-medium text-[#8E8E93]"
          />
          <SplitTextReveal
            as="h2"
            mode="word-mask"
            delay={0.06}
            text="Intelligent Systems, Engineered for the Modern Web"
            className="mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
          />
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            delay={0.16}
            text="We combine AI-ready software architecture, interactive 3D engineering, and crisp web development to build autonomous digital experiences that adapt, perform, and scale with your brand."
            className="mt-5 max-w-lg text-sm leading-relaxed text-[#8E8E93] sm:text-base"
          />

          <div className="vision-reveal-item mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              data-cursor="pointer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0D0D12] py-2.5 pr-3 pl-5 text-xs font-medium text-white transition-colors hover:border-white/35 hover:bg-[#15151C]"
            >
              <span>Explore Vyntrio Engineering</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        <div ref={stageRef} className="relative h-[380px] w-full sm:h-[480px] lg:col-span-6">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-44 w-44 rounded-3xl bg-[#6366F1]/15 blur-3xl" />
              </div>
            }
          >
            <RobotSculpture3D />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
