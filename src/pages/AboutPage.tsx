import { useEffect, useRef } from 'react';
import { CAPABILITY_PILLARS, PROCESS_STEPS, TEAM_NETWORK, TECH_STACK } from '../data/studioData';
import { gsap, ScrollTrigger, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { FinalCTA } from '../components/FinalCTA';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { StackedStickyServices } from '../components/StackedStickyServices';
import { FounderProfileSection } from '../components/sections/FounderProfileSection';

interface AboutPageProps {
  onOpenBooking?: () => void;
}

export default function AboutPage({ onOpenBooking = () => {} }: AboutPageProps) {
  const pageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    ScrollTrigger.refresh();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-fade-in',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.12,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-[#000000] pt-36 text-white">
      {/* A Global Network Of Talent - matching recording 00:12 - 00:13 */}
      <section className="mx-auto max-w-[1060px] px-5 pb-20 sm:px-8">
        <div className="text-center">
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            triggerOnMount
            text="About Vyntrio Design · India & Global"
            className="text-xs font-medium text-[#8E8E93]"
          />
          <SplitTextReveal
            as="h1"
            mode="char-split"
            triggerOnMount
            delay={0.08}
            textGradient
            text="A Global Network Of Talent"
            className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl"
          />
        </div>

        {/* Stacked Roster / Discipline Bars */}
        <div className="about-fade-in mt-12 space-y-3">
          {TEAM_NETWORK.map((row, idx) => (
            <div
              key={row.name}
              className="studio-card flex flex-col justify-between gap-1 rounded-2xl px-6 py-4.5 sm:flex-row sm:items-center sm:px-8"
            >
              <SplitTextReveal
                as="span"
                mode="word-mask"
                triggerOnMount
                delay={0.22 + idx * 0.06}
                text={row.name}
                className="font-display text-sm font-medium text-white sm:text-base"
              />
              <SplitTextReveal
                as="span"
                mode="clip-mask"
                triggerOnMount
                delay={0.28 + idx * 0.06}
                text={row.role}
                className="text-xs text-[#8E8E93]"
              />
            </div>
          ))}
        </div>

        {/* Centered Editorial Manifesto matching recording 00:14 */}
        <div className="mx-auto mt-24 max-w-4xl text-center sm:mt-32">
          <SplitTextReveal
            as="p"
            mode="word-mask"
            stagger={0.02}
            duration={0.85}
            text="We don't just create amazing works, we partner with our clients to revolutionize their industries through groundbreaking digital experiences. From redefining brand engagement to boosting conversions, every project we take on is an opportunity to challenge the norm, deliver excellence, and leave an impact."
            className="font-display text-2xl font-medium leading-[1.28] tracking-[-0.025em] text-white sm:text-4xl"
          />
        </div>
      </section>

      {/* Founder Profile: Adithyan Narayanan */}
      <FounderProfileSection onOpenBooking={onOpenBooking} />

      {/* Accelerate Growth 01 - 04 Stacked Sticky Overlapping Cards */}
      <StackedStickyServices items={CAPABILITY_PILLARS} />

      {/* Our 5-Stage Process */}
      <section className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <SplitTextReveal
              as="p"
              mode="clip-mask"
              text="Methodology"
              className="text-xs font-medium text-[#8E8E93]"
            />
            <SplitTextReveal
              as="h2"
              mode="word-mask"
              text="From Vision to Reality"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            />
          </div>
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            delay={0.1}
            text="Five disciplined stages taking ambitious concepts from strategic discovery to production launch."
            className="max-w-sm text-xs text-[#8E8E93]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="studio-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono text-xs text-[#818CF8] tabular-nums">
                  {step.number}
                </span>
                <SplitTextReveal
                  as="h3"
                  mode="word-mask"
                  start="top 90%"
                  text={step.title}
                  className="mt-3 font-display text-xl font-semibold text-white"
                />
                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  start="top 90%"
                  delay={0.08}
                  text={step.description}
                  className="mt-2 text-xs leading-relaxed text-[#8E8E93]"
                />
              </div>
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                start="top 92%"
                delay={0.14}
                text={step.deliverable}
                className="mt-6 border-t border-white/[0.08] pt-3 text-[11px] text-white/75"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
        <div className="mb-10">
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            text="Engineering"
            className="text-xs font-medium text-[#8E8E93]"
          />
          <SplitTextReveal
            as="h2"
            mode="word-mask"
            text="Technology Stack"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {TECH_STACK.map((group) => (
            <div key={group.category} className="studio-card rounded-2xl p-7">
              <SplitTextReveal
                as="h3"
                mode="word-mask"
                start="top 90%"
                text={group.category}
                className="border-b border-white/10 pb-4 font-display text-lg font-semibold text-white"
              />
              <ul className="mt-5 space-y-4">
                {group.items.map((tech) => (
                  <li key={tech.name}>
                    <SplitTextReveal
                      as="p"
                      mode="word-mask"
                      start="top 92%"
                      text={tech.name}
                      className="text-sm font-medium text-white"
                    />
                    <SplitTextReveal
                      as="p"
                      mode="clip-mask"
                      start="top 92%"
                      delay={0.05}
                      text={tech.role}
                      className="text-xs text-[#8E8E93]"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA onOpenBooking={onOpenBooking} />
    </main>
  );
}
