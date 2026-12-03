import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

interface CaseStudy {
  id: string;
  year: string;
  title: string;
  role: string;
  image: string;
  challenge: string;
  solution: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    year: '2026',
    title: 'Kinetik Telemetry Cockpit',
    role: 'Design Systems & WebGL Lead',
    image: '/src/assets/images/project_kinetik_ev_1796321668586.jpg',
    challenge:
      'Translate dense battery and torque telemetry into a distraction-free automotive configurator.',
    solution:
      'Engineered an obsidian monochrome cockpit system paired with sub-16ms WebGL state updates.',
  },
  {
    id: 'cs2',
    year: '2025',
    title: 'Verve Spatial Operating Kit',
    role: 'Principal Product Engineer',
    image: '/src/assets/images/project_verve_spatial_1796321670046.jpg',
    challenge:
      'Bridge spatial hardware mathematics with approachable developer documentation.',
    solution:
      'Built an interactive node graph explorer and responsive typographic docs portal.',
  },
  {
    id: 'cs3',
    year: '2024',
    title: 'Solaris Quantitative Terminal',
    role: 'Staff Frontend Architect',
    image: '/src/assets/images/project_solaris_fintech_1796321669125.jpg',
    challenge:
      'Unify multi-currency institutional execution sheets without visual fatigue.',
    solution:
      'Crafted keyboard-first grid navigation with strict tabular-numeral typography.',
  },
];

export default function AlexMorganDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [msgSent, setMsgSent] = useState(false);
  const [msgEmail, setMsgEmail] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.am-hero-anim',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const submitMsg = (e: FormEvent) => {
    e.preventDefault();
    if (!msgEmail.includes('@')) return;
    setMsgSent(true);
  };

  return (
    <DemoShell demoName="ALEX MORGAN Portfolio" slug="alex-morgan" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#F8F8F6] text-[#0A0A0A] selection:bg-[#0A0A0A] selection:text-[#F8F8F6]"
      >
        {/* 3-Zone Monochrome Editorial Header */}
        <header className="sticky top-0 z-40 border-b border-[#0A0A0A]/10 bg-[#F8F8F6]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1300px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#am-top"
              className="font-display text-sm font-bold tracking-[0.14em] text-[#0A0A0A] whitespace-nowrap shrink-0"
            >
              ALEX MORGAN
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#6B6B70]">
              <a href="#am-about" className="hover:text-[#0A0A0A] whitespace-nowrap shrink-0">
                About
              </a>
              <a href="#am-work" className="hover:text-[#0A0A0A] whitespace-nowrap shrink-0">
                Work
              </a>
              <a href="#am-experience" className="hover:text-[#0A0A0A] whitespace-nowrap shrink-0">
                Experience
              </a>
              <a href="#am-contact" className="hover:text-[#0A0A0A] whitespace-nowrap shrink-0">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#am-contact"
                className="bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium text-[#F8F8F6] hover:opacity-85 whitespace-nowrap shrink-0"
              >
                Say Hello
              </a>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Menu"
                className="flex h-10 w-10 items-center justify-center border border-[#0A0A0A]/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {mobileMenu && (
            <div className="border-t border-[#0A0A0A]/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#am-about" onClick={() => setMobileMenu(false)}>
                  About
                </a>
                <a href="#am-work" onClick={() => setMobileMenu(false)}>
                  Work
                </a>
                <a href="#am-experience" onClick={() => setMobileMenu(false)}>
                  Experience
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Oversized Intro + Monochrome Portrait */}
        <section id="am-top" className="mx-auto grid max-w-[1300px] grid-cols-1 gap-10 px-6 py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="am-hero-anim font-mono text-xs text-[#6B6B70]">
              Principal Design Engineer · Zurich &amp; Remote
            </p>
            <h1 className="am-hero-anim mt-4 font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              Crafting Quiet Systems Where Design Meets Code.
            </h1>
            <p className="am-hero-anim mt-6 max-w-lg text-sm leading-relaxed text-[#6B6B70]">
              Fictional personal portfolio concept showcasing Swiss monochrome hierarchy, design
              engineering craftsmanship, and tactile case study narration.
            </p>
          </div>

          <div className="am-hero-anim aspect-[3/4] max-h-[540px] overflow-hidden bg-[#ECECE8] lg:col-span-5">
            <img
              src="/src/assets/images/demo_alex_morgan_1796324937345.jpg"
              alt="Alex Morgan standing in monochrome architectural studio"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* About & Skills */}
        <section id="am-about" className="border-y border-[#0A0A0A]/10 px-6 py-16">
          <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#6B6B70]">Discipline</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                Bridging Typography &amp; Performance.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
              {[
                { label: 'Design Systems', detail: 'Token architecture, Figma-to-React pipelines, WCAG AA craft' },
                { label: 'Creative Motion', detail: 'GSAP choreography, ScrollTrigger pinning, GPU compositing' },
                { label: 'Web Engineering', detail: 'React 19, TypeScript, Three.js WebGL & sub-second SSR' },
              ].map((sk) => (
                <div key={sk.label} className="border border-[#0A0A0A]/12 bg-[#ECECE8] p-5">
                  <h3 className="font-display text-sm font-bold">{sk.label}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B6B70]">{sk.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Work Case Studies */}
        <section id="am-work" className="mx-auto max-w-[1300px] px-6 py-16">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Selected Case Studies
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                onClick={() => setActiveCase(cs)}
                className="group cursor-pointer border border-[#0A0A0A]/12 bg-[#ECECE8]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between p-5">
                  <div>
                    <p className="font-mono text-[11px] text-[#6B6B70]">
                      {cs.year} · {cs.role}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">{cs.title}</h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0A0A0A]" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="am-experience" className="border-t border-[#0A0A0A]/10 px-6 py-16">
          <div className="mx-auto max-w-[1300px]">
            <h2 className="font-display text-3xl font-bold tracking-tight">Experience</h2>
            <div className="mt-6 divide-y divide-[#0A0A0A]/12">
              {[
                { period: '2024 – Present', role: 'Principal Design Engineer · Independent Practice' },
                { period: '2021 – 2024', role: 'Staff UI Architect · Verve Spatial Labs' },
                { period: '2019 – 2021', role: 'Senior Creative Technologist · Studio Nord' },
              ].map((exp) => (
                <div
                  key={exp.period}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <span className="font-medium text-[#0A0A0A]">{exp.role}</span>
                  <span className="font-mono text-xs text-[#6B6B70] tabular-nums">{exp.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Contact */}
        <section id="am-contact" className="border-t border-[#0A0A0A]/10 bg-[#ECECE8] px-6 py-16">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Available for Select Q2 Advisory
            </h2>
            {msgSent ? (
              <p className="mt-4 text-sm text-[#0A0A0A]">
                Demo message recorded from {msgEmail}.
              </p>
            ) : (
              <form onSubmit={submitMsg} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={msgEmail}
                  onChange={(e) => setMsgEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 border border-[#0A0A0A]/20 bg-[#F8F8F6] px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="bg-[#0A0A0A] px-6 py-3 text-xs font-semibold text-[#F8F8F6]"
                >
                  Connect
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="border-t border-[#0A0A0A]/10 px-6 py-8 text-xs text-[#6B6B70]">
          <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-4 sm:flex-row">
            <span>ALEX MORGAN · Fictional Portfolio Concept by Vyntrio Design</span>
            <span>Design &amp; Engineering</span>
          </div>
        </footer>

        {activeCase && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            onClick={() => setActiveCase(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#F8F8F6] p-7 text-[#0A0A0A]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs text-[#6B6B70]">
                    {activeCase.year} · {activeCase.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{activeCase.title}</h3>
                </div>
                <button type="button" onClick={() => setActiveCase(null)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 aspect-[16/9] overflow-hidden bg-[#ECECE8]">
                <img src={activeCase.image} alt={activeCase.title} className="h-full w-full object-cover" />
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <p>
                  <strong>Challenge:</strong> {activeCase.challenge}
                </p>
                <p>
                  <strong>Solution:</strong> {activeCase.solution}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
