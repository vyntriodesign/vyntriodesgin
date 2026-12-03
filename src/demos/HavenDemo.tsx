import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, Menu, Search, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

interface Property {
  id: string;
  title: string;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Estate';
  price: string;
  beds: number;
  baths: number;
  area: string;
  images: string[];
  description: string;
}

const PROPERTIES: Property[] = [
  {
    id: 'h1',
    title: 'Villa Calma Cliffside Residence',
    location: 'Goa Coast, India',
    type: 'Villa',
    price: '$4,250,000',
    beds: 5,
    baths: 6,
    area: '7,800 sq ft',
    images: [
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
      '/src/assets/images/project_aether_arch_1796321669438.jpg',
    ],
    description:
      'Cantilevered limestone and acoustic glass estate featuring an 18-meter infinity edge pool and private sea terrace.',
  },
  {
    id: 'h2',
    title: 'Horizon Glass Penthouse 42B',
    location: 'Worli Sea Face, Mumbai',
    type: 'Penthouse',
    price: '$6,800,000',
    beds: 4,
    baths: 5,
    area: '5,900 sq ft',
    images: [
      '/src/assets/images/studio_about_editorial_1796321671589.jpg',
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
    ],
    description:
      'Double-height sky residence overlooking the Arabian Sea with private elevator vestibule and walnut library.',
  },
  {
    id: 'h3',
    title: 'Casa Solis Brutalist Sanctuary',
    location: 'Mallorca, Spain',
    type: 'Estate',
    price: '$5,600,000',
    beds: 6,
    baths: 7,
    area: '9,400 sq ft',
    images: [
      '/src/assets/images/project_aether_arch_1796321669438.jpg',
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
    ],
    description:
      'Architectural compound nestled in 4 acres of olive groves with shaded travertine loggias and guest pavilion.',
  },
  {
    id: 'h4',
    title: 'The Cedar Pavilion Residence',
    location: 'Coonoor Hills, India',
    type: 'Estate',
    price: '$2,950,000',
    beds: 4,
    baths: 4,
    area: '5,200 sq ft',
    images: [
      '/src/assets/images/demo_haven_estate_1796324937368.jpg',
      '/src/assets/images/studio_about_editorial_1796321671589.jpg',
    ],
    description:
      'Elevated tea-estate sanctuary framed in charred cedar and local gneiss stone overlooking misty valleys.',
  },
];

export default function HavenDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState('');
  const [propType, setPropType] = useState<'All' | 'Villa' | 'Penthouse' | 'Estate'>('All');
  const [minBeds, setMinBeds] = useState<number>(0);
  const [selectedProp, setSelectedProp] = useState<Property | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [tourSent, setTourSent] = useState(false);
  const [viewerEmail, setViewerEmail] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.haven-hero-anim',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const filtered = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase());
      const matchesType = propType === 'All' || p.type === propType;
      const matchesBeds = p.beds >= minBeds;
      return matchesQuery && matchesType && matchesBeds;
    });
  }, [query, propType, minBeds]);

  const submitTour = (e: FormEvent) => {
    e.preventDefault();
    if (!viewerEmail.includes('@')) return;
    setTourSent(true);
  };

  return (
    <DemoShell demoName="HAVEN Luxury Real Estate" slug="haven" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#FAF9F6] text-[#1A2220] selection:bg-[#1A2220] selection:text-[#FAF9F6]"
      >
        {/* 3-Zone Architectural Real Estate Header */}
        <header className="sticky top-0 z-40 border-b border-[#1A2220]/10 bg-[#FAF9F6]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#haven-top"
              className="text-2xl font-medium tracking-[0.16em] text-[#1A2220] whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              HAVEN
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#1A2220]/65">
              <a href="#haven-listings" className="hover:text-[#1A2220] whitespace-nowrap shrink-0">
                Residences
              </a>
              <a href="#haven-listings" className="hover:text-[#1A2220] whitespace-nowrap shrink-0">
                Coastal
              </a>
              <a href="#haven-listings" className="hover:text-[#1A2220] whitespace-nowrap shrink-0">
                Advisory
              </a>
              <a href="#haven-inquire" className="hover:text-[#1A2220] whitespace-nowrap shrink-0">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#haven-inquire"
                className="bg-[#1A2220] px-5 py-2.5 text-xs font-medium text-[#FAF9F6] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                Schedule Private Tour
              </a>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Menu"
                className="flex h-10 w-10 items-center justify-center border border-[#1A2220]/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {mobileMenu && (
            <div className="border-t border-[#1A2220]/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#haven-listings" onClick={() => setMobileMenu(false)}>
                  Residences
                </a>
                <a href="#haven-inquire" onClick={() => setMobileMenu(false)}>
                  Schedule Private Tour
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Discovery Hero */}
        <section id="haven-top" className="mx-auto max-w-[1360px] px-6 pt-12 pb-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="haven-hero-anim text-xs tracking-[0.16em] text-[#7A6A4F]">
                Curated Architectural Real Estate
              </p>
              <h1
                className="haven-hero-anim mt-3 text-5xl font-medium leading-[0.98] text-[#1A2220] sm:text-7xl"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Residences Defined by Light &amp; Landscape.
              </h1>
            </div>
            <div className="haven-hero-anim lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#1A2220]/70">
                Private brokerage representing design-forward coastal villas, urban penthouses, and
                rural architectural sanctuaries across India and Southern Europe.
              </p>
            </div>
          </div>

          <div className="haven-hero-anim mt-8 aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#EFECE4]">
            <img
              src="/src/assets/images/demo_haven_estate_1796324937368.jpg"
              alt="Villa Calma twilight coastal architectural view"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Search & Filter Bar + Listings */}
        <section id="haven-listings" className="mx-auto max-w-[1360px] px-6 py-14">
          <div className="grid grid-cols-1 gap-4 border border-[#1A2220]/12 bg-[#EFECE4] p-4 md:grid-cols-12 md:items-center">
            <div className="relative md:col-span-5">
              <Search className="absolute top-3 left-3.5 h-4 w-4 text-[#1A2220]/45" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by residence or location (e.g. Goa, Mumbai)..."
                className="w-full border border-[#1A2220]/15 bg-[#FAF9F6] py-2.5 pr-4 pl-10 text-xs text-[#1A2220] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 md:col-span-5">
              {(['All', 'Villa', 'Penthouse', 'Estate'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPropType(t)}
                  className={`px-3.5 py-2 text-xs font-medium ${
                    propType === t
                      ? 'bg-[#1A2220] text-[#FAF9F6]'
                      : 'bg-[#FAF9F6] text-[#1A2220]/75'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="md:col-span-2">
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                aria-label="Minimum bedrooms"
                className="w-full border border-[#1A2220]/15 bg-[#FAF9F6] px-3 py-2.5 text-xs text-[#1A2220]"
              >
                <option value={0}>Beds: Any</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
              </select>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((prop) => (
              <article
                key={prop.id}
                onClick={() => {
                  setSelectedProp(prop);
                  setGalleryIdx(0);
                  setTourSent(false);
                }}
                className="group cursor-pointer border border-[#1A2220]/10 bg-[#EFECE4]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[#7A6A4F]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{prop.location}</span>
                    </span>
                    <span className="font-mono text-[#1A2220] tabular-nums">{prop.price}</span>
                  </div>
                  <h2
                    className="mt-2 text-2xl font-medium text-[#1A2220]"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {prop.title}
                  </h2>
                  <p className="mt-3 font-mono text-xs text-[#1A2220]/65 tabular-nums">
                    {prop.beds} Beds · {prop.baths} Baths · {prop.area}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Inquiry Section */}
        <section id="haven-inquire" className="border-t border-[#1A2220]/10 bg-[#EFECE4] px-6 py-16">
          <div className="mx-auto max-w-[900px] text-center">
            <h2
              className="text-3xl font-medium sm:text-4xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Arrange a Discreet Architectural Viewing.
            </h2>
            {tourSent ? (
              <p className="mt-5 text-sm text-[#7A6A4F]">
                Private tour request recorded for {viewerEmail}. (Simulated real estate demo UI)
              </p>
            ) : (
              <form onSubmit={submitTour} className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={viewerEmail}
                  onChange={(e) => setViewerEmail(e.target.value)}
                  placeholder="Enter your email for portfolio dossier..."
                  className="flex-1 border border-[#1A2220]/20 bg-[#FAF9F6] px-4 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="bg-[#1A2220] px-6 py-3 text-xs font-medium text-[#FAF9F6]"
                >
                  Request Dossier
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="border-t border-[#1A2220]/10 px-6 py-8 text-xs text-[#1A2220]/60">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>HAVEN Estates · Fictional Real Estate Platform by Vyntrio Design</span>
            <span>Mumbai · Goa · Mallorca</span>
          </div>
        </footer>

        {/* Property Detail Modal */}
        {selectedProp && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProp(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#FAF9F6] p-6 text-[#1A2220] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-[#7A6A4F]">
                    {selectedProp.type} · {selectedProp.location}
                  </p>
                  <h3
                    className="mt-1 text-3xl font-medium"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    {selectedProp.title}
                  </h3>
                </div>
                <button type="button" onClick={() => setSelectedProp(null)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 aspect-[16/9] overflow-hidden bg-[#EFECE4]">
                <img
                  src={selectedProp.images[galleryIdx]}
                  alt={selectedProp.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex gap-2">
                {selectedProp.images.map((im, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setGalleryIdx(i)}
                    className={`h-12 w-20 overflow-hidden border ${
                      galleryIdx === i ? 'border-[#1A2220]' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={im} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#1A2220]/75">
                {selectedProp.description}
              </p>
              <div className="mt-4 flex flex-wrap justify-between gap-4 border-t border-[#1A2220]/10 pt-4 font-mono text-xs">
                <span>
                  {selectedProp.beds} Beds · {selectedProp.baths} Baths · {selectedProp.area}
                </span>
                <span className="font-semibold text-[#1A2220]">{selectedProp.price}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </DemoShell>
  );
}
