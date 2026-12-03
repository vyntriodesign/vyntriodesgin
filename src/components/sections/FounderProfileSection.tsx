import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import {
  animateMediaAperture,
  animateScrubParallax,
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
} from '../../lib/animations';
import { SplitTextReveal } from '../SplitTextReveal';

const FOUNDER_EXPERTISE = [
  'React.js',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'GSAP',
  'UI/UX Design',
] as const;

interface FounderProfileSectionProps {
  onOpenBooking?: () => void;
}

export function FounderProfileSection({ onOpenBooking }: FounderProfileSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const linkedInProfile = STUDIO_INFO.socials.find((s) => s.name === 'LinkedIn');
  const githubProfile = STUDIO_INFO.socials.find((s) => s.name.toLowerCase() === 'github');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      animateMediaAperture(portraitWrapRef.current, portraitImgRef.current, 'top 84%');
      if (portraitParallaxRef.current && portraitWrapRef.current) {
        animateScrubParallax(portraitParallaxRef.current, portraitWrapRef.current, -10);
      }

      gsap.fromTo(
        '.founder-stagger-item',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.founder-hero-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.founder-skill-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.045,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.founder-skills-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.founder-connect-anim',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: '.founder-connect-wrap',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Founder Profile — Adithyan Narayanan"
      className="border-t border-white/[0.08] bg-[#000000] text-white"
    >
      {/* 1. FOUNDER HERO */}
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="founder-hero-grid grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Oversized Swiss-Editorial Typography & Intro */}
          <div className="lg:col-span-7">
            <div className="founder-stagger-item flex items-center gap-3 text-xs tracking-[0.18em] text-[#999999] uppercase">
              <span className="h-px w-8 bg-[#F4F3EF]/40" aria-hidden="true" />
              <span>Founder Leadership</span>
            </div>

            <SplitTextReveal
              as="h2"
              mode="char-split"
              textGradient
              start="top 86%"
              stagger={0.015}
              text="THE MIND BEHIND VYNTRIO."
              className="mt-6 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[4.5rem]"
            />

            <div className="founder-stagger-item mt-10 flex flex-col gap-2 border-y border-white/12 py-6 sm:flex-row sm:items-baseline sm:justify-between">
              <SplitTextReveal
                as="h3"
                mode="word-mask"
                start="top 88%"
                text="Adithyan Narayanan"
                className="font-display text-2xl font-semibold tracking-tight text-[#F4F3EF] sm:text-3xl"
              />
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                start="top 88%"
                delay={0.08}
                text="Founder & Full-Stack Developer"
                className="font-mono text-xs tracking-wide text-[#999999] uppercase sm:text-sm"
              />
            </div>

            <SplitTextReveal
              as="p"
              mode="word-mask"
              start="top 88%"
              stagger={0.02}
              delay={0.12}
              text="I'm Adithyan, a developer passionate about building meaningful digital experiences through thoughtful design and modern technology. I founded VYNTRIO to bring creative ideas to life through exceptional web experiences."
              className="mt-8 max-w-2xl font-display text-lg font-normal leading-[1.55] tracking-[-0.01em] text-[#F4F3EF]/90 sm:text-2xl"
            />
          </div>

          {/* Right Column: Asymmetric Portrait Frame with Mask Reveal & Subtle Parallax */}
          <div className="lg:col-span-5 lg:pt-4">
            <div
              ref={portraitWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0E]"
            >
              <div ref={portraitParallaxRef} className="absolute -inset-y-6 inset-x-0">
                <img
                  ref={portraitImgRef}
                  src="/images/founder.webp"
                  alt="Adithyan Narayanan — Founder and Full-Stack Developer of VYNTRIO DESIGN"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <p className="font-display text-base font-medium text-[#F4F3EF]">
                    Adithyan Narayanan
                  </p>
                  <p className="text-xs text-[#999999]">Founder · VYNTRIO DESIGN</p>
                </div>
                <span className="font-mono text-[11px] tracking-widest text-[#F4F3EF]/60 uppercase">
                  Studio Lead
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FOUNDER STORY */}
      <div className="border-t border-white/[0.08] bg-[#070709] py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                text="Founder Story"
                className="font-mono text-xs tracking-[0.16em] text-[#999999] uppercase"
              />
              <SplitTextReveal
                as="h3"
                mode="word-mask"
                delay={0.06}
                text="MORE THAN JUST WRITING CODE."
                className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F4F3EF] sm:text-5xl"
              />
            </div>

            <div className="space-y-6 lg:col-span-7 lg:pl-8">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                delay={0.08}
                text="My journey into web development started with curiosity about how digital experiences are built. Over time, that curiosity grew into a passion for designing and developing websites and applications that combine creativity, functionality, and technology."
                className="text-base leading-[1.75] text-[#F4F3EF]/85 sm:text-lg"
              />
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                delay={0.16}
                text="Through VYNTRIO, I aim to create digital experiences that help ambitious businesses establish a stronger online presence."
                className="border-l border-[#F4F3EF]/25 pl-5 text-base leading-[1.75] text-[#999999] sm:text-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. TECHNICAL EXPERTISE */}
      <div className="border-t border-white/[0.08] bg-[#000000] py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                text="Technical Expertise"
                className="font-mono text-xs tracking-[0.16em] text-[#999999] uppercase"
              />
              <SplitTextReveal
                as="h3"
                mode="word-mask"
                delay={0.06}
                text="Core Engineering & Design Stack"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
              />
            </div>
            <SplitTextReveal
              as="p"
              mode="clip-mask"
              delay={0.12}
              text="The technologies and visual systems used across VYNTRIO builds."
              className="max-w-xs text-xs leading-relaxed text-[#999999]"
            />
          </div>

          <div className="founder-skills-grid mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {FOUNDER_EXPERTISE.map((skill, idx) => {
              const isActive = hoveredSkill === skill;
              const isDimmed = hoveredSkill !== null && !isActive;
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={skill}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`founder-skill-row group relative flex items-center justify-between border-b border-white/10 py-5 transition-opacity duration-300 sm:py-6 ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-baseline gap-5 transition-transform duration-300 ease-out group-hover:translate-x-2">
                    <span className="font-mono text-xs text-[#999999] tabular-nums transition-colors duration-300 group-hover:text-[#F4F3EF]">
                      {indexLabel}
                    </span>
                    <SplitTextReveal
                      as="span"
                      mode="word-mask"
                      start="top 92%"
                      delay={0.03 * idx}
                      text={skill}
                      className="font-display text-2xl font-medium tracking-[-0.025em] text-[#F4F3EF] transition-colors duration-300 group-hover:text-white sm:text-3xl"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-px w-0 bg-[#F4F3EF] transition-all duration-300 ease-out group-hover:w-10"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. FOUNDER PHILOSOPHY (Warm Ivory Editorial Contrast Block) */}
      <div className="bg-[#F4F3EF] py-20 text-[#090909] sm:py-28">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                text="Founder Philosophy"
                className="font-mono text-xs tracking-[0.16em] text-[#555555] uppercase"
              />
              <SplitTextReveal
                as="h3"
                mode="char-split"
                stagger={0.012}
                text="DESIGN WITH INTENTION. BUILD WITH PURPOSE."
                className="mt-4 font-display text-3xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#090909] sm:text-5xl lg:text-6xl"
              />
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                delay={0.1}
                text="I believe great digital experiences happen when creative thinking meets thoughtful engineering. Every project should have a purpose, a strong visual identity, and an experience that feels effortless to use."
                className="border-t border-[#090909]/15 pt-6 text-base leading-[1.7] text-[#151515] sm:text-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. CONNECT WITH THE FOUNDER */}
      <div className="founder-connect-wrap border-t border-white/[0.08] bg-[#000000] py-20 sm:py-24">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-[#0A0A0D] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                text="Direct Studio Desk"
                className="font-mono text-xs tracking-[0.16em] text-[#999999] uppercase"
              />
              <SplitTextReveal
                as="h3"
                mode="word-mask"
                delay={0.06}
                text="Connect With Adithyan"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F3EF] sm:text-4xl"
              />
              <p className="founder-connect-anim mt-3 max-w-xl text-sm leading-relaxed text-[#999999]">
                Every engagement at VYNTRIO is personally directed from initial architecture
                through production launch.
              </p>
            </div>

            <div className="founder-connect-anim flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                data-cursor="pointer"
                className="inline-flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#121216] px-5 py-4 text-sm font-medium text-[#F4F3EF] transition-colors hover:border-white/40 hover:bg-[#191920] sm:w-auto sm:min-w-[300px]"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#999999]" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#999999]" aria-hidden="true" />
              </a>

              <div className="flex w-full flex-wrap gap-3 sm:w-auto sm:min-w-[300px]">
                {linkedInProfile && (
                  <a
                    href={linkedInProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="inline-flex flex-1 items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/50 px-5 py-3.5 text-xs font-medium text-white transition-colors hover:border-white/35"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                  </a>
                )}

                {githubProfile && (
                  <a
                    href={githubProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="inline-flex flex-1 items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/50 px-5 py-3.5 text-xs font-medium text-white transition-colors hover:border-white/35"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                  </a>
                )}

                {onOpenBooking && (
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    data-cursor="pointer"
                    className="inline-flex flex-1 items-center justify-between gap-3 rounded-2xl bg-[#F4F3EF] px-5 py-3.5 text-xs font-semibold text-[#090909] transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <span>Schedule a Call</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
