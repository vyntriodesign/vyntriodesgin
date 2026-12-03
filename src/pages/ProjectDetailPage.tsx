import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Monitor, Smartphone } from 'lucide-react';
import { DEMO_PROJECTS } from '../data/demoProjects';
import { PROJECTS } from '../data/studioData';
import { animateMediaAperture, gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoViewportPreview } from '../components/DemoViewportPreview';
import { StudioMedia } from '../components/StudioMedia';
import { FinalCTA } from '../components/FinalCTA';
import { SplitTextReveal } from '../components/SplitTextReveal';

const HeroSculpture3D = lazy(() =>
  import('../components/HeroSculpture3D').then((m) => ({ default: m.HeroSculpture3D }))
);

interface ProjectDetailPageProps {
  onOpenBooking?: () => void;
}

export default function ProjectDetailPage({ onOpenBooking = () => {} }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const pageRef = useRef<HTMLElement | null>(null);
  const heroMediaRef = useRef<HTMLDivElement | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);

  const demoIdx = DEMO_PROJECTS.findIndex((d) => d.slug === slug);
  const demoProject = demoIdx >= 0 ? DEMO_PROJECTS[demoIdx] : undefined;

  const legacyIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const legacyProject = !demoProject && legacyIdx >= 0 ? PROJECTS[legacyIdx] : undefined;

  useEffect(() => {
    setPreviewMode('desktop');
  }, [slug]);

  useEffect(() => {
    if (!pageRef.current || (!demoProject && !legacyProject) || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pd-hero-anim',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
        }
      );

      animateMediaAperture(heroMediaRef.current, undefined, 'top 90%');

      gsap.fromTo(
        '.pd-section-anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.pd-overview-wrap',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [slug, demoProject, legacyProject]);

  useEffect(() => {
    if (!previewFrameRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      previewFrameRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: EASE_EDITORIAL }
    );
  }, [previewMode]);

  if (!demoProject && !legacyProject) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-5 pt-28 text-center text-white">
        <p className="font-mono text-xs text-[#8E8E93]">404</p>
        <SplitTextReveal
          as="h1"
          mode="char-split"
          triggerOnMount
          text="Project Not Found"
          className="mt-3 font-display text-4xl font-semibold text-white"
        />
        <p className="mt-2 max-w-md text-sm text-[#8E8E93]">
          The requested concept demonstration could not be located in our portfolio.
        </p>
        <Link
          to="/works"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Works</span>
        </Link>
      </main>
    );
  }

  // Primary view: one of the 8 fictional interactive demo concepts
  if (demoProject) {
    const prevDemo = DEMO_PROJECTS[(demoIdx - 1 + DEMO_PROJECTS.length) % DEMO_PROJECTS.length];
    const nextDemo = DEMO_PROJECTS[(demoIdx + 1) % DEMO_PROJECTS.length];

    return (
      <main key={demoProject.slug} ref={pageRef} className="bg-[#000000] pt-32 text-white">
        <section className="mx-auto max-w-[1260px] px-5 pb-16 sm:px-8">
          <Link
            to="/works"
            className="pd-hero-anim inline-flex items-center gap-2 text-xs font-medium text-[#8E8E93] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Works</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="pd-hero-anim flex flex-wrap items-center gap-2 text-xs text-[#8E8E93]">
                <span className="font-mono text-white">{demoProject.index}</span>
                <span aria-hidden="true">·</span>
                <span>{demoProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{demoProject.industry}</span>
                <span aria-hidden="true">·</span>
                <span>Fictional Concept Showcase</span>
              </div>
              <SplitTextReveal
                as="h1"
                mode="char-split"
                triggerOnMount
                delay={0.08}
                text={demoProject.name}
                className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl"
              />
              <p className="pd-hero-anim mt-3 font-display text-lg text-white/80">
                {demoProject.tagline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end lg:text-right">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                triggerOnMount
                delay={0.18}
                text={demoProject.shortDescription}
                className="text-sm leading-relaxed text-[#8E8E93]"
              />
              <Link
                to={`/demo/${demoProject.slug}`}
                data-cursor="pointer"
                className="pd-hero-anim inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.03]"
              >
                <span>Launch Live Demo Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="pd-hero-anim grid grid-cols-2 gap-6 border-b border-white/10 py-7 sm:grid-cols-4">
            <div>
              <p className="text-xs text-[#8E8E93]">Classification</p>
              <p className="mt-1 text-sm font-medium text-white">Fictional Portfolio Concept</p>
            </div>
            <div>
              <p className="text-xs text-[#8E8E93]">Category</p>
              <p className="mt-1 text-sm text-white">{demoProject.category}</p>
            </div>
            <div>
              <p className="text-xs text-[#8E8E93]">Industry</p>
              <p className="mt-1 text-sm text-white/85">{demoProject.industry}</p>
            </div>
            <div>
              <p className="text-xs text-[#8E8E93]">Technologies</p>
              <p className="mt-1 text-sm text-white/85">{demoProject.technologies.join(' · ')}</p>
            </div>
          </div>

          <div
            ref={heroMediaRef}
            className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#09090D]"
          >
            <StudioMedia
              src={demoProject.heroImage}
              alt={`${demoProject.name} concept visual`}
              title={demoProject.name}
              priority
            />
          </div>
        </section>

        <section className="pd-overview-wrap mx-auto max-w-[1260px] px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="pd-section-anim space-y-8 lg:col-span-6">
              <div>
                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  text="Concept Overview"
                  className="text-xs font-medium text-[#8E8E93]"
                />
                <SplitTextReveal
                  as="h2"
                  mode="word-mask"
                  text="Editorial & Technical Direction"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-white"
                />
                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  delay={0.08}
                  text={demoProject.overview}
                  className="mt-4 text-sm leading-relaxed text-[#8E8E93] sm:text-base"
                />
              </div>

              <div className="border-t border-white/10 pt-6">
                <SplitTextReveal
                  as="h3"
                  mode="word-mask"
                  text="Visual System & Craft"
                  className="font-display text-lg font-semibold text-white"
                />
                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  delay={0.06}
                  text={demoProject.designApproach}
                  className="mt-2 text-sm leading-relaxed text-[#8E8E93]"
                />
              </div>
            </div>

            <div className="pd-section-anim space-y-6 lg:col-span-6">
              <div className="studio-card rounded-2xl p-7">
                <SplitTextReveal
                  as="h3"
                  mode="word-mask"
                  text="Interactive Capabilities Built"
                  className="font-display text-lg font-semibold text-white"
                />
                <ul className="mt-4 space-y-3">
                  {demoProject.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#8E8E93]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/75"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="studio-card flex items-center justify-between gap-4 rounded-2xl p-6">
                <div>
                  <p className="text-xs text-[#8E8E93]">Color Architecture</p>
                  <p className="mt-1 font-mono text-xs text-white/80">
                    {demoProject.palette.bg} · {demoProject.palette.surface} · {demoProject.palette.accent}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {[
                    demoProject.palette.bg,
                    demoProject.palette.surface,
                    demoProject.palette.text,
                    demoProject.palette.accent,
                  ].map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-6 w-6 rounded-md border border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1260px] px-5 py-16 sm:px-8">
          <div className="studio-card rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  text="Actual Website Preview"
                  className="text-xs text-[#8E8E93]"
                />
                <SplitTextReveal
                  as="h2"
                  mode="word-mask"
                  text="Desktop & Mobile Previews"
                  className="mt-1 font-display text-2xl font-semibold text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    previewMode === 'desktop'
                      ? 'bg-white font-semibold text-black'
                      : 'border border-white/12 bg-[#09090D] text-[#8E8E93] hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desktop (1440×900)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    previewMode === 'mobile'
                      ? 'bg-white font-semibold text-black'
                      : 'border border-white/12 bg-[#09090D] text-[#8E8E93] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mobile (390×844)</span>
                </button>
                <Link
                  to={`/demo/${demoProject.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121218] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/35"
                >
                  <span>Open Full Interactive Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div ref={previewFrameRef} className="mt-8">
              <DemoViewportPreview demo={demoProject} mode={previewMode} />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 px-5 py-8 sm:grid-cols-2 sm:px-8">
          <Link
            to={`/works/${prevDemo.slug}`}
            data-cursor="pointer"
            className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-7"
          >
            <span className="inline-flex items-center gap-2 text-xs text-[#8E8E93]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Concept</span>
            </span>
            <span className="mt-3 font-display text-2xl font-semibold text-white">
              {prevDemo.name}
            </span>
          </Link>

          <Link
            to={`/works/${nextDemo.slug}`}
            data-cursor="pointer"
            className="studio-card studio-card-hover flex flex-col items-end justify-between rounded-2xl p-7 text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs text-[#8E8E93]">
              <span>Next Concept</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-white">
              <span>{nextDemo.name}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </section>

        <FinalCTA onOpenBooking={onOpenBooking} />
      </main>
    );
  }

  // Fallback for legacy studioData slugs if referenced directly
  const project = legacyProject!;
  const prevProject = PROJECTS[(legacyIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(legacyIdx + 1) % PROJECTS.length];

  return (
    <main key={project.slug} ref={pageRef} className="bg-[#000000] pt-32 text-white">
      <section className="mx-auto max-w-[1260px] px-5 pb-16 sm:px-8">
        <Link
          to="/works"
          className="pd-hero-anim inline-flex items-center gap-2 text-xs font-medium text-[#8E8E93] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Works</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="pd-hero-anim flex flex-wrap items-center gap-2 text-xs text-[#8E8E93]">
              <span className="font-mono text-white">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <SplitTextReveal
              as="h1"
              mode="char-split"
              triggerOnMount
              delay={0.08}
              text={project.title}
              className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl"
            />
          </div>

          <div className="lg:col-span-4">
            <SplitTextReveal
              as="p"
              mode="clip-mask"
              triggerOnMount
              delay={0.18}
              text={project.shortDescription}
              className="text-sm leading-relaxed text-[#8E8E93]"
            />
          </div>
        </div>

        <div
          ref={heroMediaRef}
          className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#09090D]"
        >
          {project.useInteractive3DPreview ? (
            <Suspense fallback={<div className="h-full w-full bg-[#0A0A0E]" />}>
              <HeroSculpture3D variant="hero" />
            </Suspense>
          ) : (
            <StudioMedia
              src={project.heroImage}
              alt={`${project.title} hero visual`}
              title={project.title}
              priority
            />
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1260px] grid-cols-1 gap-5 px-5 py-8 sm:grid-cols-2 sm:px-8">
        <Link
          to={`/works/${prevProject.slug}`}
          data-cursor="pointer"
          className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-7"
        >
          <span className="inline-flex items-center gap-2 text-xs text-[#8E8E93]">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </span>
          <span className="mt-3 font-display text-2xl font-semibold text-white">
            {prevProject.title}
          </span>
        </Link>

        <Link
          to={`/works/${nextProject.slug}`}
          data-cursor="pointer"
          className="studio-card studio-card-hover flex flex-col items-end justify-between rounded-2xl p-7 text-right"
        >
          <span className="inline-flex items-center gap-2 text-xs text-[#8E8E93]">
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-white">
            <span>{nextProject.title}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </section>

      <FinalCTA onOpenBooking={onOpenBooking} />
    </main>
  );
}
