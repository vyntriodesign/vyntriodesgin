import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

const AGENCY_CAMPAIGNS = [
  {
    title: 'Solstice Audio Launch',
    scope: 'Brand Architecture · Interactive Web',
    image: '/src/assets/images/demo_form_frame_1796324938470.jpg',
  },
  {
    title: 'Kroma Optics Identity',
    scope: 'Art Direction · Motion Film',
    image: '/src/assets/images/project_verve_spatial_1796321670046.jpg',
  },
  {
    title: 'Nordic Botanical Flagship',
    scope: 'E-Commerce · Packaging',
    image: '/src/assets/images/project_velour_atelier_1796321670047.jpg',
  },
  {
    title: 'Hyperion Aerospace Portal',
    scope: 'Digital Product · Design System',
    image: '/src/assets/images/project_kinetik_ev_1796321668586.jpg',
  },
];

export default function FormAndFrameDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeService, setActiveService] = useState(0);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefSent, setBriefSent] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ff-hero-reveal',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  return (
    <DemoShell demoName="FORM & FRAME Creative Agency" slug="form-and-frame" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#EFECE6] text-[#0D0D0D] selection:bg-[#D94E28] selection:text-white"
      >
        {/* 3-Zone Editorial Agency Navbar */}
        <header className="sticky top-0 z-40 border-b border-[#0D0D0D]/12 bg-[#EFECE6]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#ff-top"
              className="font-display text-lg font-bold tracking-tight text-[#0D0D0D] whitespace-nowrap shrink-0"
            >
              FORM &amp; FRAME
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#0D0D0D]/65">
              <a href="#ff-work" className="hover:text-[#0D0D0D] whitespace-nowrap shrink-0">
                Work
              </a>
              <a href="#ff-services" className="hover:text-[#0D0D0D] whitespace-nowrap shrink-0">
                Services
              </a>
              <a href="#ff-process" className="hover:text-[#0D0D0D] whitespace-nowrap shrink-0">
                Process
              </a>
              <a href="#ff-about" className="hover:text-[#0D0D0D] whitespace-nowrap shrink-0">
                Studio
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setBriefSent(false);
                  setBriefOpen(true);
                }}
                className="rounded-full bg-[#D94E28] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                Start a Brief
              </button>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Menu"
                className="flex h-10 w-10 items-center justify-center border border-[#0D0D0D]/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="border-t border-[#0D0D0D]/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#ff-work" onClick={() => setMobileMenu(false)}>
                  Work
                </a>
                <a href="#ff-services" onClick={() => setMobileMenu(false)}>
                  Services
                </a>
                <a href="#ff-process" onClick={() => setMobileMenu(false)}>
                  Process
                </a>
                <a href="#ff-about" onClick={() => setMobileMenu(false)}>
                  Studio
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Asymmetric Oversized Hero */}
        <section id="ff-top" className="mx-auto max-w-[1360px] px-6 pt-14 pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="ff-hero-reveal text-xs font-medium text-[#D94E28]">
                Independent Brand &amp; Digital Direction
              </p>
              <h1 className="ff-hero-reveal mt-3 font-display text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-[#0D0D0D] sm:text-7xl lg:text-[5.5rem]">
                Culture-First Systems for Category Leaders.
              </h1>
            </div>
            <div className="ff-hero-reveal lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#0D0D0D]/70">
                We unite editorial brand positioning, sculptural 3D craft, and expressive web
                engineering to launch unforgettable products.
              </p>
            </div>
          </div>

          <div className="ff-hero-reveal mt-12 aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#E4E0D8]">
            <img
              src="/src/assets/images/demo_form_frame_1796324938470.jpg"
              alt="FORM & FRAME sculptural monolith installation"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Featured Portfolio Grid */}
        <section id="ff-work" className="mx-auto max-w-[1360px] px-6 py-16">
          <div className="flex items-end justify-between border-b border-[#0D0D0D]/15 pb-6">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Selected Releases
            </h2>
            <span className="font-mono text-xs text-[#0D0D0D]/60">04 Concept Works</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            {AGENCY_CAMPAIGNS.map((camp, i) => (
              <article
                key={camp.title}
                className={`group overflow-hidden bg-[#E4E0D8] ${
                  i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={camp.image}
                    alt={camp.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs text-[#0D0D0D]/60">{camp.scope}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0D0D0D]">
                      {camp.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#D94E28]" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Services & Creative Process */}
        <section id="ff-services" className="bg-[#0D0D0D] px-6 py-20 text-[#EFECE6]">
          <div className="mx-auto max-w-[1360px]">
            <div id="ff-about" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs text-[#D94E28]">What We Craft</p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Built Around Tension &amp; Clarity.
                </h2>
              </div>
              <div className="space-y-3 lg:col-span-7">
                {[
                  {
                    t: '01. Brand Strategy & Narrative',
                    d: 'Positioning workshops, verbal systems, and bold visual language built to separate startups from noise.',
                  },
                  {
                    t: '02. Flagship Interactive Websites',
                    d: 'Custom React + GSAP editorial websites crafted from blank canvases—zero templates.',
                  },
                  {
                    t: '03. Campaign Film & 3D Direction',
                    d: 'Sculptural product launches, tactile WebGL viewports, and kinetic motion systems.',
                  },
                  {
                    t: '04. Design Systems & Product UI',
                    d: 'Scalable token libraries connecting marketing storytelling seamlessly to product interfaces.',
                  },
                ].map((srv, idx) => (
                  <button
                    key={srv.t}
                    type="button"
                    onClick={() => setActiveService(idx)}
                    className={`w-full border p-5 text-left transition-colors ${
                      activeService === idx
                        ? 'border-[#D94E28] bg-[#181818]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <h3 className="font-display text-xl font-semibold">{srv.t}</h3>
                    {activeService === idx && (
                      <p className="mt-2 text-xs leading-relaxed text-[#EFECE6]/70">{srv.d}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div id="ff-process" className="mt-16 grid grid-cols-1 gap-4 border-t border-white/10 pt-12 sm:grid-cols-4">
              {['01 · Immerse', '02 · Frame', '03 · Sculpt', '04 · Ship'].map((step) => (
                <div key={step} className="border border-white/10 p-5">
                  <p className="font-mono text-xs text-[#D94E28]">{step}</p>
                  <p className="mt-2 text-xs text-[#EFECE6]/70">
                    Rapid iterative sprints pairing design directors directly with creative
                    engineers.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fictional Sample Testimonials + CTA */}
        <section className="mx-auto max-w-[1360px] px-6 py-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                quote:
                  '"Form & Frame gave our hardware launch a sculptural clarity that immediately resonated with collectors worldwide."',
                author: 'Maya Lin-Kovacs · Solstice Audio (Fictional Sample)',
              },
              {
                quote:
                  '"Their asymmetric editorial direction transformed how enterprise partners perceive our platform."',
                author: 'Henrik Solberg · Hyperion Systems (Fictional Sample)',
              },
            ].map((item) => (
              <div key={item.author} className="border border-[#0D0D0D]/15 bg-[#E4E0D8] p-7">
                <p className="font-display text-lg font-medium text-[#0D0D0D]">{item.quote}</p>
                <p className="mt-4 text-xs text-[#0D0D0D]/60">{item.author}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[#0D0D0D]/15 pt-12 sm:flex-row sm:items-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Have a Flagship in Mind?
            </h2>
            <button
              type="button"
              onClick={() => {
                setBriefSent(false);
                setBriefOpen(true);
              }}
              className="rounded-full bg-[#0D0D0D] px-8 py-4 text-xs font-semibold text-[#EFECE6] hover:bg-[#D94E28]"
            >
              Launch Agency Brief
            </button>
          </div>
        </section>

        <footer className="border-t border-[#0D0D0D]/15 px-6 py-8 text-xs text-[#0D0D0D]/60">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>FORM &amp; FRAME · Fictional Creative Agency Concept by Vyntrio Design</span>
            <span>London · New York · Bengaluru</span>
          </div>
        </footer>

        {briefOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setBriefOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#EFECE6] p-7 text-[#0D0D0D]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">Project Inquiry (Demo)</h3>
                <button type="button" onClick={() => setBriefOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              {briefSent ? (
                <p className="mt-5 text-sm text-[#D94E28]">
                  Simulated agency brief received. Thank you for exploring FORM &amp; FRAME.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBriefSent(true);
                  }}
                  className="mt-5 space-y-4"
                >
                  <input
                    required
                    placeholder="Brand or Company"
                    className="w-full border border-[#0D0D0D]/20 bg-white px-4 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email"
                    className="w-full border border-[#0D0D0D]/20 bg-white px-4 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#D94E28] py-3 text-xs font-semibold text-white"
                  >
                    Send Demo Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
