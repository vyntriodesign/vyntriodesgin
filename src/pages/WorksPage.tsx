import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Compass, Cpu, Layers, Monitor, Sparkles } from 'lucide-react';
import { DEMO_PROJECTS, DemoFilterCategory } from '../data/demoProjects';
import { INDUSTRY_SECTORS, PROJECTS } from '../data/studioData';
import { gsap, ScrollTrigger, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoCardThumbnail } from '../components/DemoViewportPreview';
import { StudioMedia } from '../components/StudioMedia';
import { FinalCTA } from '../components/FinalCTA';
import { SplitTextReveal } from '../components/SplitTextReveal';

const CATEGORIES: ('All' | DemoFilterCategory)[] = [
  'All',
  'E-commerce',
  'SaaS',
  'Portfolio',
  'Landing Page',
  'Business Website',
];

const SECTOR_ICONS = [Cpu, Building2, Layers, Compass, Sparkles];

const SECTOR_TO_DEMO_SLUG: Record<string, string> = {
  'verve-spatial': 'form-and-frame',
  'aether-architects': 'atelier',
  'solaris-capital': 'nexora',
  'kinetik-mobility': 'alex-morgan',
  'velour-atelier': 'noire',
};

interface WorksPageProps {
  onOpenBooking?: () => void;
}

export default function WorksPage({ onOpenBooking = () => {} }: WorksPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | DemoFilterCategory>('All');
  const pageRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === 'All'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    ScrollTrigger.refresh();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.works-hero-anim',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.18,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
        }
      );

      el.querySelectorAll<HTMLElement>('.industry-row-anim').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: EASE_EDITORIAL,
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.works-grid-card',
        { y: 24, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: EASE_EDITORIAL,
        }
      );
    }, grid);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <main ref={pageRef} className="bg-[#000000] pt-36 text-white">
      <section className="mx-auto max-w-[1260px] px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SplitTextReveal
            as="p"
            mode="word-mask"
            triggerOnMount
            text="Fictional Concept Showcases."
            className="font-display text-2xl font-medium tracking-tight text-[#8E8E93] sm:text-3xl"
          />
          <SplitTextReveal
            as="h1"
            mode="char-split"
            triggerOnMount
            delay={0.1}
            stagger={0.015}
            text="Digital Footprint That People Can't Forget"
            className="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <p className="works-hero-anim mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-[#8E8E93] sm:text-sm">
            Every project below is an independently interactive fictional concept website built by
            Vyntrio Design for portfolio demonstration—not a real client engagement.
          </p>

          <div
            role="tablist"
            aria-label="Filter works by category"
            className="works-hero-anim mt-9 flex flex-wrap items-center justify-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white font-semibold text-black'
                      : 'border border-white/12 bg-[#0C0C10] text-[#8E8E93] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {filtered.map((project, idx) => {
            const isSpotlight = activeCategory === 'All' && idx < 2;
            const colClass = isSpotlight ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-4';

            return (
              <article
                key={project.id}
                className={`works-grid-card studio-card studio-card-hover group flex flex-col overflow-hidden rounded-2xl ${colClass}`}
              >
                <Link to={`/demo/${project.slug}`} data-cursor="view" className="block">
                  <DemoCardThumbnail
                    demo={project}
                    heightClass={isSpotlight ? 'h-64 sm:h-72' : 'h-56'}
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between bg-[#0B0B0E] p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8E8E93]">
                      <span>
                        {project.industry} <span aria-hidden="true">·</span> {project.category}
                      </span>
                      <span className="font-mono text-white/55">{project.index}</span>
                    </div>

                    <SplitTextReveal
                      key={`${activeCategory}-${project.id}-title`}
                      as="h2"
                      mode="word-mask"
                      start="top 92%"
                      delay={0.08}
                      text={project.name}
                      className="mt-2 font-display text-xl font-semibold text-white"
                    />

                    <p className="mt-2 text-xs leading-relaxed text-[#8E8E93]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 font-mono text-[11px] text-white/60">
                      {project.technologies.slice(0, 4).join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <Link
                      to={`/demo/${project.slug}`}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      to={`/works/${project.slug}`}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E8E93] transition-colors hover:text-white"
                    >
                      <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Desktop / Mobile</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="industries-section-wrap mx-auto max-w-[1260px] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D0D11] px-3.5 py-1 text-[11px] font-medium text-[#8E8E93]">
            <SplitTextReveal as="span" mode="clip-mask" text="Industries" />
          </div>
          <SplitTextReveal
            as="h2"
            mode="word-mask"
            text="Driving Innovation Across Diverse Industries"
            className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            delay={0.1}
            text="Explore how our architectural approach translates across luxury retail, SaaS platforms, architecture, hospitality, and creative studios."
            className="mt-3 text-xs leading-relaxed text-[#8E8E93] sm:text-sm"
          />
        </div>

        <div className="mt-14 space-y-4">
          {INDUSTRY_SECTORS.map((sector, idx) => {
            const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
            const mappedDemoSlug = SECTOR_TO_DEMO_SLUG[sector.previewSlug];
            const linkedDemo = DEMO_PROJECTS.find((d) => d.slug === mappedDemoSlug);
            const fallbackProject = PROJECTS.find((p) => p.slug === sector.previewSlug);
            const targetPath = linkedDemo
              ? `/demo/${linkedDemo.slug}`
              : `/works/${sector.previewSlug}`;
            const thumbSrc = linkedDemo?.heroImage ?? fallbackProject?.heroImage;
            const thumbTitle = linkedDemo?.name ?? fallbackProject?.title ?? sector.name;

            return (
              <Link
                key={sector.id}
                to={targetPath}
                data-cursor="view"
                className="industry-row-anim studio-card studio-card-hover group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl p-6 sm:p-8 md:grid-cols-12"
              >
                <div className="flex items-start gap-4 md:col-span-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <SplitTextReveal
                      as="h3"
                      mode="word-mask"
                      start="top 88%"
                      delay={0.12}
                      text={sector.name}
                      className="font-display text-xl font-semibold text-white sm:text-2xl"
                    />
                    <SplitTextReveal
                      as="p"
                      mode="clip-mask"
                      start="top 88%"
                      delay={0.18}
                      text={sector.tagline}
                      className="mt-1.5 text-xs leading-relaxed text-[#8E8E93] sm:text-sm"
                    />
                    <SplitTextReveal
                      as="p"
                      mode="clip-mask"
                      start="top 90%"
                      delay={0.22}
                      text={linkedDemo ? `Fictional Concept Demo · ${linkedDemo.name}` : sector.metricsPreview}
                      className="mt-3 font-mono text-[11px] text-white/70"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#060608] p-4 md:col-span-6">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#8E8E93]">Launch Interactive Concept</p>
                    <SplitTextReveal
                      as="p"
                      mode="word-mask"
                      start="top 88%"
                      delay={0.16}
                      text={linkedDemo ? linkedDemo.tagline : sector.uiPrompt}
                      className="mt-1 font-display text-base font-medium leading-snug text-white"
                    />
                    <SplitTextReveal
                      as="p"
                      mode="clip-mask"
                      start="top 90%"
                      delay={0.22}
                      text={thumbTitle}
                      className="mt-0.5 text-xs text-[#8E8E93]"
                    />
                  </div>
                  {thumbSrc && (
                    <div className="h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/10">
                      <StudioMedia
                        src={thumbSrc}
                        alt={thumbTitle}
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <FinalCTA onOpenBooking={onOpenBooking} />
    </main>
  );
}
