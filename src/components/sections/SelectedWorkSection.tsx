import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Monitor } from 'lucide-react';
import { DEMO_PROJECTS } from '../../data/demoProjects';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { DemoCardThumbnail } from '../DemoViewportPreview';
import { SplitTextReveal } from '../SplitTextReveal';

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.works-header-anim',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.bento-work-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.bento-grid-container',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#000000] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            text="Fictional Concept Showcases · Interactive Capabilities"
            className="text-xs font-medium tracking-wide text-[#8E8E93]"
          />
          <SplitTextReveal
            as="h2"
            mode="char-split"
            textGradient
            text="Our Featured Projects"
            className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl"
          />
          <p className="works-header-anim mt-3 max-w-2xl text-xs leading-relaxed text-[#8E8E93] sm:text-sm">
            Eight original fictional website concepts engineered to demonstrate Vyntrio Design&apos;s
            range across luxury commerce, SaaS software, editorial portfolios, and service businesses.
          </p>
          <Link
            to="/works"
            data-cursor="pointer"
            className="works-header-anim mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0C0C10] py-2 pr-2 pl-5 text-xs font-medium text-white transition-colors hover:border-white/35 hover:bg-[#15151C]"
          >
            <span>Explore All 8 Concepts</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="bento-grid-container mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {DEMO_PROJECTS.map((demo, idx) => {
            const isSpotlight = idx < 2;
            const colClass = isSpotlight ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-4';

            return (
              <article
                key={demo.id}
                className={`bento-work-card studio-card studio-card-hover group flex flex-col overflow-hidden rounded-2xl ${colClass}`}
              >
                <Link to={`/demo/${demo.slug}`} data-cursor="view" className="block">
                  <DemoCardThumbnail
                    demo={demo}
                    heightClass={isSpotlight ? 'h-64 sm:h-72' : 'h-56'}
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E8E93]">
                      <span>
                        {demo.industry} <span aria-hidden="true">·</span> {demo.category}
                      </span>
                      <span className="font-mono text-white/55">{demo.index}</span>
                    </div>

                    <SplitTextReveal
                      as="h3"
                      mode="word-mask"
                      start="top 92%"
                      text={demo.name}
                      className="mt-2 font-display text-xl font-semibold tracking-tight text-white"
                    />

                    <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                      {demo.shortDescription}
                    </p>

                    <p className="mt-4 font-mono text-[11px] text-white/60">
                      {demo.technologies.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <Link
                      to={`/demo/${demo.slug}`}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      to={`/works/${demo.slug}`}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E8E93] transition-colors hover:text-white"
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previews</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
