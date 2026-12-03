import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

interface ArchWork {
  id: string;
  title: string;
  location: string;
  year: string;
  area: string;
  materials: string;
  images: string[];
  summary: string;
}

const ARCH_WORKS: ArchWork[] = [
  {
    id: 'a1',
    title: 'Kuroshio Tidal Pavilion',
    location: 'Alibaug, India',
    year: '2026',
    area: '6,800 sq ft',
    materials: 'Board-Formed Concrete · Burma Teak',
    images: [
      '/src/assets/images/project_aether_arch_1796321669438.jpg',
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
    ],
    summary:
      'Cantilevered coastal residence calibrated to cross-ventilate monsoon trade winds while framing ocean horizons.',
  },
  {
    id: 'a2',
    title: 'Haus Limmat Courtyard',
    location: 'Zurich, Switzerland',
    year: '2025',
    area: '4,200 sq ft',
    materials: 'Honed Limestone · Oxidized Brass',
    images: [
      '/src/assets/images/studio_about_editorial_1796321671589.jpg',
      '/src/assets/images/project_aether_arch_1796321669438.jpg',
    ],
    summary:
      'An inward-facing gallery dwelling built around a central rain courtyard and passive solar thermal mass.',
  },
  {
    id: 'a3',
    title: 'Veranda Solis Villa',
    location: 'Mallorca, Spain',
    year: '2025',
    area: '7,450 sq ft',
    materials: 'Rammed Earth · Travertine',
    images: [
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
      '/src/assets/images/studio_about_editorial_1796321671589.jpg',
    ],
    summary:
      'Anchored directly into limestone cliffs, merging indoor living volumes with shaded coastal loggias.',
  },
  {
    id: 'a4',
    title: 'Kyoto Timber Study',
    location: 'Kyoto, Japan',
    year: '2024',
    area: '3,100 sq ft',
    materials: 'Charred Cedar · Plaster',
    images: [
      '/src/assets/images/project_aether_arch_1796321669438.jpg',
      '/src/assets/images/demo_form_frame_1796324938470.jpg',
    ],
    summary:
      'Quiet reading sanctuary exploring traditional mortise-and-tenon joinery and diffused shoji daylight.',
  },
];

export default function AtelierDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [selectedWork, setSelectedWork] = useState<ArchWork | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.atelier-hero-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.includes('@')) return;
    setInquirySent(true);
  };

  return (
    <DemoShell demoName="ATELIER Architecture" slug="atelier" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#F4F1EA] text-[#1C1B19] selection:bg-[#1C1B19] selection:text-[#F4F1EA]"
      >
        {/* 3-Zone Editorial Light Header */}
        <header className="sticky top-0 z-40 border-b border-[#1C1B19]/10 bg-[#F4F1EA]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#atelier-top"
              className="text-xl font-semibold tracking-[0.14em] text-[#1C1B19] whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              ATELIER
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#1C1B19]/65">
              <a href="#atelier-works" className="hover:text-[#1C1B19] whitespace-nowrap shrink-0">
                Projects
              </a>
              <a href="#atelier-practice" className="hover:text-[#1C1B19] whitespace-nowrap shrink-0">
                Studio
              </a>
              <a href="#atelier-services" className="hover:text-[#1C1B19] whitespace-nowrap shrink-0">
                Services
              </a>
              <a href="#atelier-contact" className="hover:text-[#1C1B19] whitespace-nowrap shrink-0">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#atelier-contact"
                className="bg-[#1C1B19] px-5 py-2.5 text-xs font-medium text-[#F4F1EA] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
              >
                Private Commission
              </a>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Toggle Menu"
                className="flex h-10 w-10 items-center justify-center border border-[#1C1B19]/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="border-t border-[#1C1B19]/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#atelier-works" onClick={() => setMobileMenu(false)}>
                  Projects
                </a>
                <a href="#atelier-practice" onClick={() => setMobileMenu(false)}>
                  Studio
                </a>
                <a href="#atelier-services" onClick={() => setMobileMenu(false)}>
                  Services
                </a>
                <a href="#atelier-contact" onClick={() => setMobileMenu(false)}>
                  Contact
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Hero Monograph */}
        <section id="atelier-top" className="mx-auto max-w-[1360px] px-6 pt-12 pb-16">
          <p className="atelier-hero-reveal text-xs tracking-[0.18em] text-[#8C6B4F]">
            Architecture &amp; Spatial Practice · Est. 2018
          </p>
          <h1
            className="atelier-hero-reveal mt-4 max-w-4xl text-5xl font-medium leading-[0.98] tracking-tight text-[#1C1B19] sm:text-7xl"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            Architecture Measured by Light, Proportion &amp; Stillness.
          </h1>
          <div className="atelier-hero-reveal mt-10 aspect-[16/9] max-h-[580px] w-full overflow-hidden bg-[#EAE5DC]">
            <img
              src="/src/assets/images/project_aether_arch_1796321669438.jpg"
              alt="Kuroshio Tidal Pavilion concrete facade"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Horizontal Project Scrolling Section */}
        <section id="atelier-works" className="border-y border-[#1C1B19]/10 py-16">
          <div className="mx-auto flex max-w-[1360px] items-end justify-between px-6">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#8C6B4F]">Selected Index</p>
              <h2
                className="mt-1 text-3xl font-medium sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Monograph Archive
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll projects left"
                className="flex h-10 w-10 items-center justify-center border border-[#1C1B19]/20 hover:bg-[#1C1B19] hover:text-[#F4F1EA]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll projects right"
                className="flex h-10 w-10 items-center justify-center border border-[#1C1B19]/20 hover:bg-[#1C1B19] hover:text-[#F4F1EA]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="mt-10 flex gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {ARCH_WORKS.map((work, idx) => (
              <article
                key={work.id}
                onClick={() => {
                  setSelectedWork(work);
                  setImgIdx(0);
                }}
                className="group w-[320px] shrink-0 cursor-pointer bg-[#EAE5DC] sm:w-[440px]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={work.images[0]}
                    alt={work.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between p-5">
                  <div>
                    <p className="font-mono text-[11px] text-[#8C6B4F] tabular-nums">
                      0{idx + 1} · {work.location}
                    </p>
                    <h3
                      className="mt-1 text-2xl font-medium text-[#1C1B19]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {work.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#1C1B19]/60" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Studio Practice & Services */}
        <section
          id="atelier-practice"
          className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12"
        >
          <div id="atelier-services" className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] text-[#8C6B4F]">Studio Practice</p>
            <h2
              className="mt-3 text-4xl font-medium leading-tight"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Material Honesty Across Every Latitude.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#1C1B19]/70">
              Our multidisciplinary team partners with private patrons and cultural foundations on
              site-specific residences, pavilions, and tactile interior environments.
            </p>
          </div>

          <div className="divide-y divide-[#1C1B19]/12 lg:col-span-7">
            {[
              { title: '01. Architectural Masterplanning', scope: 'Site topography, climate & orientation studies' },
              { title: '02. Private Coastal & Alpine Residences', scope: 'Full-cycle schematic through site handover' },
              { title: '03. Interior Architecture & Millwork', scope: 'Custom joinery, stone detailing & lighting' },
              { title: '04. Material Conservation & Research', scope: 'Low-carbon rammed earth & raw concrete craft' },
            ].map((srv) => (
              <div key={srv.title} className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                <h3
                  className="text-2xl font-medium text-[#1C1B19]"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  {srv.title}
                </h3>
                <span className="text-xs text-[#1C1B19]/65">{srv.scope}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Commission Contact Form */}
        <section id="atelier-contact" className="border-t border-[#1C1B19]/10 bg-[#EAE5DC] px-6 py-16">
          <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.16em] text-[#8C6B4F]">Commissions</p>
              <h2
                className="mt-2 text-3xl font-medium sm:text-4xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Discuss a Site or Spatial Brief.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#1C1B19]/70">
                Zurich · Mumbai · Lisbon · Accepting 4 new residential commissions annually.
              </p>
            </div>

            <div className="lg:col-span-7">
              {inquirySent ? (
                <div className="border border-[#1C1B19]/20 bg-[#F4F1EA] p-6">
                  <p className="text-sm font-medium text-[#1C1B19]">
                    Thank you, {inquiryName}. Your fictional architectural inquiry preview has been
                    recorded.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Your Name"
                    className="border border-[#1C1B19]/20 bg-[#F4F1EA] px-4 py-3 text-sm focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="Email Address"
                    className="border border-[#1C1B19]/20 bg-[#F4F1EA] px-4 py-3 text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#1C1B19] px-6 py-3.5 text-xs font-medium tracking-wider text-[#F4F1EA] sm:col-span-2 sm:w-fit"
                  >
                    Submit Studio Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <footer className="border-t border-[#1C1B19]/10 px-6 py-8 text-xs text-[#1C1B19]/60">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>ATELIER Spatial · Fictional Portfolio Concept by Vyntrio Design</span>
            <span>Architecture &amp; Interiors</span>
          </div>
        </footer>

        {/* Case Study Modal */}
        {selectedWork && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedWork(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl border border-[#1C1B19]/15 bg-[#F4F1EA] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs text-[#8C6B4F]">
                    {selectedWork.location} · {selectedWork.year}
                  </p>
                  <h3
                    className="mt-1 text-3xl font-medium text-[#1C1B19]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {selectedWork.title}
                  </h3>
                </div>
                <button type="button" onClick={() => setSelectedWork(null)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 aspect-[16/9] overflow-hidden bg-[#EAE5DC]">
                <img
                  src={selectedWork.images[imgIdx]}
                  alt={selectedWork.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex gap-2">
                {selectedWork.images.map((im, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`h-12 w-20 overflow-hidden border ${
                      imgIdx === i ? 'border-[#1C1B19]' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={im} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#1C1B19]/75">
                {selectedWork.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-6 border-t border-[#1C1B19]/10 pt-4 text-xs text-[#1C1B19]/70">
                <span>Floor Area: {selectedWork.area}</span>
                <span>Materials: {selectedWork.materials}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
