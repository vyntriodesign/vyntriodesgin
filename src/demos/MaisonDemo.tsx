import { FormEvent, useEffect, useRef, useState } from 'react';
import { Calendar, Check, Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

interface Dish {
  id: string;
  course: 'Tasting Menu' | 'À La Carte' | 'Cellar';
  name: string;
  notes: string;
  price: string;
  dietary: ('Plant-Forward' | 'Gluten-Free')[];
}

const MENU_ITEMS: Dish[] = [
  {
    id: 'm1',
    course: 'Tasting Menu',
    name: 'Line-Caught Turbot · Smoked Fennel Emulsion',
    notes: 'Wild sea fennel, charred leek ash, preserved Meyer lemon',
    price: '$54',
    dietary: ['Gluten-Free'],
  },
  {
    id: 'm2',
    course: 'Tasting Menu',
    name: 'Roasted Maitake · Black Truffle Jus',
    notes: 'Foraged forest mushrooms, chestnut puree, aged kombu glaze',
    price: '$42',
    dietary: ['Plant-Forward', 'Gluten-Free'],
  },
  {
    id: 'm3',
    course: 'À La Carte',
    name: 'Dry-Aged Duck Breast · Fig & Buckwheat',
    notes: '14-day crown dry-age, roasted black figs, toasted cacao nib',
    price: '$58',
    dietary: ['Gluten-Free'],
  },
  {
    id: 'm4',
    course: 'À La Carte',
    name: 'Heritage Squash Agnolotti · Sage Butter',
    notes: 'Hand-rolled saffron pasta, browned cultured butter, hazelnut',
    price: '$36',
    dietary: ['Plant-Forward'],
  },
  {
    id: 'm5',
    course: 'Cellar',
    name: '2016 Coteaux Champenois · Blanc de Noirs',
    notes: 'Mineral chalk finish, orchard pear, brioche complexity',
    price: '$32 / glass',
    dietary: ['Plant-Forward', 'Gluten-Free'],
  },
  {
    id: 'm6',
    course: 'Cellar',
    name: 'Smoked Bergamot & Cedarwood Infusion (Zero-Proof)',
    notes: 'Cold-distilled botanical pairing, verjus blanc',
    price: '$22 / glass',
    dietary: ['Plant-Forward', 'Gluten-Free'],
  },
];

export default function MaisonDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [course, setCourse] = useState<'Tasting Menu' | 'À La Carte' | 'Cellar'>('Tasting Menu');
  const [dietFilter, setDietFilter] = useState<'All' | 'Plant-Forward' | 'Gluten-Free'>('All');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState('2026-12-18');
  const [time, setTime] = useState('19:30');
  const [guestName, setGuestName] = useState('');
  const [reserved, setReserved] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.maison-hero-anim',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const dishes = MENU_ITEMS.filter((item) => {
    if (item.course !== course) return false;
    if (dietFilter === 'All') return true;
    return item.dietary.includes(dietFilter);
  });

  const handleReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setReserved(true);
  };

  return (
    <DemoShell demoName="MAISON Fine Dining" slug="maison" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#12100E] text-[#F2ECE1] selection:bg-[#C99E5B] selection:text-[#12100E]"
      >
        {/* 3-Zone Warm Luxury Header */}
        <header className="sticky top-0 z-40 border-b border-[#F2ECE1]/10 bg-[#12100E]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#maison-top"
              className="text-2xl font-medium tracking-[0.18em] text-[#F2ECE1] whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              MAISON
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs text-[#F2ECE1]/70">
              <a href="#maison-menu" className="hover:text-[#F2ECE1] whitespace-nowrap shrink-0">
                Seasonal Menu
              </a>
              <a href="#maison-story" className="hover:text-[#F2ECE1] whitespace-nowrap shrink-0">
                Our Story
              </a>
              <a href="#maison-visit" className="hover:text-[#F2ECE1] whitespace-nowrap shrink-0">
                Location
              </a>
              <a href="#maison-reserve" className="hover:text-[#F2ECE1] whitespace-nowrap shrink-0">
                Cellar
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#maison-reserve"
                className="bg-[#C99E5B] px-5 py-2.5 text-xs font-semibold text-[#12100E] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                Reserve a Table
              </a>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Menu"
                className="flex h-10 w-10 items-center justify-center border border-[#F2ECE1]/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {mobileMenu && (
            <div className="border-t border-[#F2ECE1]/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#maison-menu" onClick={() => setMobileMenu(false)}>
                  Seasonal Menu
                </a>
                <a href="#maison-story" onClick={() => setMobileMenu(false)}>
                  Our Story
                </a>
                <a href="#maison-reserve" onClick={() => setMobileMenu(false)}>
                  Reservations
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Cinematic Hospitality Hero */}
        <section
          id="maison-top"
          className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="maison-hero-anim text-xs tracking-[0.2em] text-[#C99E5B]">
              Open-Fire Tasting Room · Autumn Harvest
            </p>
            <h1
              className="maison-hero-anim mt-4 text-5xl font-medium leading-[0.98] text-[#F2ECE1] sm:text-7xl"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              An Intimate Table Shaped by Ember &amp; Harvest.
            </h1>
            <p className="maison-hero-anim mt-5 text-sm leading-relaxed text-[#F2ECE1]/70">
              Twenty-eight seats surrounding a hand-laid birchwood hearth. Twelve seasonal courses
              pairing coastal harvests with cellar-aged vintages.
            </p>
            <div className="maison-hero-anim mt-8 flex flex-wrap gap-3">
              <a
                href="#maison-reserve"
                className="bg-[#C99E5B] px-7 py-3.5 text-xs font-semibold text-[#12100E]"
              >
                Book Evening Seating
              </a>
              <a
                href="#maison-menu"
                className="border border-[#F2ECE1]/25 px-7 py-3.5 text-xs text-[#F2ECE1]"
              >
                Read Tasting Menu
              </a>
            </div>
          </div>

          <div className="maison-hero-anim aspect-[4/3] overflow-hidden bg-[#1C1815] lg:col-span-7">
            <img
              src="/src/assets/images/demo_maison_dining_1796324937147.jpg"
              alt="MAISON signature seared turbot plated on handmade ceramic stoneware"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Interactive Menu */}
        <section id="maison-menu" className="border-y border-[#F2ECE1]/10 bg-[#171411] px-6 py-20">
          <div className="mx-auto max-w-[1160px]">
            <div className="flex flex-col justify-between gap-6 border-b border-[#F2ECE1]/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C99E5B]">Culinary Index</p>
                <h2
                  className="mt-2 text-4xl font-medium sm:text-5xl"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Tonight&apos;s Selections
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['Tasting Menu', 'À La Carte', 'Cellar'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCourse(tab)}
                    className={`px-4 py-2 text-xs font-medium ${
                      course === tab
                        ? 'bg-[#F2ECE1] text-[#12100E]'
                        : 'border border-[#F2ECE1]/20 text-[#F2ECE1]/75'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {(['All', 'Plant-Forward', 'Gluten-Free'] as const).map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setDietFilter(diet)}
                  className={`px-3 py-1 text-[11px] ${
                    dietFilter === diet
                      ? 'bg-[#C99E5B] font-semibold text-[#12100E]'
                      : 'border border-[#F2ECE1]/15 text-[#F2ECE1]/65'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>

            <div className="mt-8 divide-y divide-[#F2ECE1]/10">
              {dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3
                      className="text-2xl font-medium text-[#F2ECE1]"
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {dish.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#F2ECE1]/60">{dish.notes}</p>
                  </div>
                  <span className="font-mono text-sm text-[#C99E5B] tabular-nums">{dish.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story & Table Reservation */}
        <section id="maison-story" className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12">
          <div id="maison-visit" className="space-y-5 lg:col-span-5">
            <p className="text-xs tracking-[0.18em] text-[#C99E5B]">Chef&apos;s Story &amp; Hours</p>
            <h2
              className="text-4xl font-medium"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              Rooted in Patience &amp; Craft.
            </h2>
            <p className="text-sm leading-relaxed text-[#F2ECE1]/70">
              Led by Chef Laurent Delacroix, Maison works directly with regenerative coastal growers
              and ceramicists to honor slow fermentation and open-ember roasting.
            </p>
            <div className="space-y-1 border-t border-[#F2ECE1]/10 pt-5 text-xs text-[#F2ECE1]/65">
              <p>Wednesday – Sunday · 18:00 to 23:00</p>
              <p>18 Rue des Archives · Demo Hospitality District</p>
            </div>
          </div>

          <div id="maison-reserve" className="border border-[#F2ECE1]/15 bg-[#1C1815] p-7 sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs text-[#C99E5B]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Table Reservation (Demo UI)</span>
            </div>

            {reserved ? (
              <div className="mt-6 space-y-4">
                <Check className="h-8 w-8 text-[#C99E5B]" />
                <h3
                  className="text-3xl font-medium"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Demo Table Held for {guestName}
                </h3>
                <p className="text-xs text-[#F2ECE1]/70">
                  {guests} · {date} at {time}. (Simulated reservation state only)
                </p>
                <button
                  type="button"
                  onClick={() => setReserved(false)}
                  className="border border-[#F2ECE1]/25 px-5 py-2 text-xs"
                >
                  Modify Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleReserve} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest Full Name"
                  className="border border-[#F2ECE1]/20 bg-[#12100E] px-4 py-3 text-sm text-[#F2ECE1] sm:col-span-2"
                />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="border border-[#F2ECE1]/20 bg-[#12100E] px-4 py-3 text-sm text-[#F2ECE1]"
                >
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests (Chef Counter)</option>
                </select>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="border border-[#F2ECE1]/20 bg-[#12100E] px-4 py-3 text-sm text-[#F2ECE1]"
                />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="border border-[#F2ECE1]/20 bg-[#12100E] px-4 py-3 text-sm text-[#F2ECE1]"
                >
                  <option>18:30</option>
                  <option>19:30</option>
                  <option>20:45</option>
                </select>
                <button
                  type="submit"
                  className="bg-[#C99E5B] py-3 text-xs font-semibold text-[#12100E]"
                >
                  Confirm Demo Table
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="border-t border-[#F2ECE1]/10 px-6 py-8 text-xs text-[#F2ECE1]/50">
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 sm:flex-row">
            <span>MAISON Dining · Fictional Hospitality Concept by Vyntrio Design</span>
            <span>Tasting Room &amp; Cellar</span>
          </div>
        </footer>
      </div>
    </DemoShell>
  );
}
