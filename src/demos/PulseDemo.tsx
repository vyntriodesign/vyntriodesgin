import { FormEvent, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { DemoComponentProps, DemoShell } from './DemoShell';

const CLASSES = [
  { id: 'c1', day: 'Mon', time: '06:30', title: 'Metabolic Engine', coach: 'Vikram Rao', spots: 4 },
  { id: 'c2', day: 'Mon', time: '18:00', title: 'Barbell Strength', coach: 'Elena Costa', spots: 2 },
  { id: 'c3', day: 'Wed', time: '07:00', title: 'VO2 Threshold', coach: 'Marcus Cole', spots: 6 },
  { id: 'c4', day: 'Wed', time: '19:00', title: 'Olympic Conditioning', coach: 'Vikram Rao', spots: 3 },
  { id: 'c5', day: 'Fri', time: '06:30', title: 'Posterior Power', coach: 'Elena Costa', spots: 5 },
  { id: 'c6', day: 'Sat', time: '09:00', title: 'Endurance Lab 75', coach: 'Marcus Cole', spots: 4 },
];

const TRAINERS = [
  { name: 'Vikram Rao', specialty: 'Strength & Biomechanics', exp: '11 yrs · CSCS' },
  { name: 'Elena Costa', specialty: 'Olympic Lifting & Mobility', exp: '9 yrs · EXOS' },
  { name: 'Marcus Cole', specialty: 'VO2 Conditioning & Recovery', exp: '12 yrs · USAW' },
];

export default function PulseDemo({ isPreview = false }: DemoComponentProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [day, setDay] = useState<'Mon' | 'Wed' | 'Fri' | 'Sat'>('Mon');
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const [billing, setBilling] = useState<'monthly' | 'quarterly'>('monthly');
  const [leadSent, setLeadSent] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (isPreview || !rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pulse-hero-anim',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: EASE_EDITORIAL }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [isPreview]);

  const toggleBook = (id: string) => {
    setBookedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.includes('@')) return;
    setLeadSent(true);
  };

  return (
    <DemoShell demoName="PULSE Performance Club" slug="pulse" isPreview={isPreview}>
      <div
        ref={rootRef}
        className="min-h-screen bg-[#090A0C] text-white selection:bg-[#C8FF00] selection:text-[#090A0C]"
      >
        {/* 3-Zone Athletic Navbar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090A0C]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
            <a
              href="#pulse-top"
              className="text-2xl font-bold tracking-[0.12em] text-white whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-athletic)' }}
            >
              PULSE
            </a>

            <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-white/70">
              <a href="#pulse-schedule" className="hover:text-white whitespace-nowrap shrink-0">
                Schedule
              </a>
              <a href="#pulse-coaches" className="hover:text-white whitespace-nowrap shrink-0">
                Coaches
              </a>
              <a href="#pulse-membership" className="hover:text-white whitespace-nowrap shrink-0">
                Memberships
              </a>
              <a href="#pulse-facilities" className="hover:text-white whitespace-nowrap shrink-0">
                Facilities
              </a>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#pulse-join"
                className="bg-[#C8FF00] px-5 py-2.5 text-xs font-bold tracking-wider text-[#090A0C] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              >
                Book Trial
              </a>
              <button
                type="button"
                onClick={() => setMobileMenu((p) => !p)}
                aria-label="Menu"
                className="flex h-10 w-10 items-center justify-center border border-white/20 md:hidden"
              >
                {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {mobileMenu && (
            <div className="border-t border-white/10 px-6 py-4 md:hidden">
              <div className="flex flex-col gap-3 text-sm">
                <a href="#pulse-schedule" onClick={() => setMobileMenu(false)}>
                  Schedule
                </a>
                <a href="#pulse-coaches" onClick={() => setMobileMenu(false)}>
                  Coaches
                </a>
                <a href="#pulse-membership" onClick={() => setMobileMenu(false)}>
                  Memberships
                </a>
              </div>
            </div>
          )}
        </header>

        {/* Hero */}
        <section id="pulse-top" className="relative overflow-hidden border-b border-white/10">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-6 py-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="pulse-hero-anim font-mono text-xs text-[#C8FF00]">
                Strength · Conditioning · Recovery Lab
              </p>
              <h1
                className="pulse-hero-anim mt-3 text-6xl font-bold uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-8xl"
                style={{ fontFamily: 'var(--font-athletic)' }}
              >
                Train Beyond Baseline.
              </h1>
              <p className="pulse-hero-anim mt-5 max-w-md text-sm leading-relaxed text-white/70">
                Precision programming, calibrated Olympic racks, metabolic testing, and cold-plunge
                recovery suites engineered for measurable athletic longevity.
              </p>
              <div className="pulse-hero-anim mt-8 flex flex-wrap gap-3">
                <a
                  href="#pulse-membership"
                  className="bg-[#C8FF00] px-7 py-3.5 text-xs font-bold text-[#090A0C]"
                >
                  View Memberships
                </a>
                <a
                  href="#pulse-schedule"
                  className="border border-white/20 px-7 py-3.5 text-xs font-semibold text-white hover:border-white"
                >
                  Explore Classes
                </a>
              </div>
            </div>

            <div className="pulse-hero-anim aspect-[16/9] overflow-hidden border border-white/10 bg-[#14161A] lg:col-span-6">
              <img
                src="/src/assets/images/demo_pulse_fitness_1796324936485.jpg"
                alt="PULSE matte black performance rack training floor"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Class Schedule */}
        <section id="pulse-schedule" className="mx-auto max-w-[1360px] px-6 py-16">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#C8FF00]">Weekly Timetable</p>
              <h2
                className="mt-1 text-4xl font-bold uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-athletic)' }}
              >
                Reserve Your Session
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['Mon', 'Wed', 'Fri', 'Sat'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  className={`px-4 py-2 text-xs font-semibold ${
                    day === d
                      ? 'bg-[#C8FF00] text-[#090A0C]'
                      : 'border border-white/15 bg-[#14161A] text-white/75'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 divide-y divide-white/10 border border-white/10 bg-[#14161A]">
            {CLASSES.filter((c) => c.day === day).map((cls) => {
              const booked = bookedIds.includes(cls.id);
              return (
                <div
                  key={cls.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-sm text-[#C8FF00] tabular-nums">{cls.time}</span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{cls.title}</h3>
                      <p className="text-xs text-white/60">
                        Coach {cls.coach} · {cls.spots} spots remaining
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBook(cls.id)}
                    className={`px-5 py-2 text-xs font-semibold ${
                      booked
                        ? 'border border-[#C8FF00] text-[#C8FF00]'
                        : 'bg-white text-[#090A0C] hover:bg-[#C8FF00]'
                    }`}
                  >
                    {booked ? 'Spot Reserved (Demo)' : 'Reserve Spot'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coaches & Facilities */}
        <section id="pulse-coaches" className="mx-auto max-w-[1360px] px-6 py-12">
          <div id="pulse-facilities" className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TRAINERS.map((trainer) => (
              <div key={trainer.name} className="border border-white/10 bg-[#14161A] p-6">
                <p className="font-mono text-xs text-[#C8FF00]">{trainer.exp}</p>
                <h3
                  className="mt-2 text-2xl font-bold uppercase text-white"
                  style={{ fontFamily: 'var(--font-athletic)' }}
                >
                  {trainer.name}
                </h3>
                <p className="mt-1 text-xs text-white/65">{trainer.specialty}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Membership Plans & Inquiry */}
        <section id="pulse-membership" className="mx-auto max-w-[1360px] px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <h2
              className="text-4xl font-bold uppercase tracking-tight"
              style={{ fontFamily: 'var(--font-athletic)' }}
            >
              Club Memberships
            </h2>
            <div className="flex border border-white/15 bg-[#14161A] p-1">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-4 py-1.5 text-xs font-semibold ${
                  billing === 'monthly' ? 'bg-white text-[#090A0C]' : 'text-white/70'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('quarterly')}
                className={`px-4 py-1.5 text-xs font-semibold ${
                  billing === 'quarterly' ? 'bg-[#C8FF00] text-[#090A0C]' : 'text-white/70'
                }`}
              >
                Quarterly (-15%)
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { name: 'Foundational', mo: 160, qtr: 136, desc: 'Unlimited open gym + 4 monthly classes' },
              { name: 'Performance', mo: 240, qtr: 204, desc: 'Unlimited classes + monthly body & VO2 scan' },
              { name: 'Private Lab', mo: 480, qtr: 408, desc: 'Dedicated coach + full recovery & cold plunge' },
            ].map((tier, idx) => (
              <div
                key={tier.name}
                className={`border p-7 ${
                  idx === 1 ? 'border-[#C8FF00] bg-[#14161A]' : 'border-white/10 bg-[#0F1115]'
                }`}
              >
                <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                <p className="mt-3 font-mono text-4xl font-bold text-white tabular-nums">
                  ${billing === 'monthly' ? tier.mo : tier.qtr}
                  <span className="text-xs font-normal text-white/55"> / mo</span>
                </p>
                <p className="mt-3 text-xs text-white/65">{tier.desc}</p>
              </div>
            ))}
          </div>

          <div id="pulse-join" className="mt-14 border border-white/10 bg-[#14161A] p-7 sm:p-10">
            <h3
              className="text-2xl font-bold uppercase text-white"
              style={{ fontFamily: 'var(--font-athletic)' }}
            >
              Request a 7-Day Trial Pass (Demo Form)
            </h3>
            {leadSent ? (
              <p className="mt-4 text-sm text-[#C8FF00]">
                Trial inquiry recorded for {leadName}. (Simulated concept form)
              </p>
            ) : (
              <form onSubmit={handleInquiry} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Full Name"
                  className="border border-white/15 bg-[#090A0C] px-4 py-3 text-sm text-white"
                />
                <input
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Email Address"
                  className="border border-white/15 bg-[#090A0C] px-4 py-3 text-sm text-white"
                />
                <button
                  type="submit"
                  className="bg-[#C8FF00] px-6 py-3 text-xs font-bold text-[#090A0C]"
                >
                  Request Trial Pass
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="border-t border-white/10 px-6 py-8 text-xs text-white/50">
          <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row">
            <span>PULSE Performance Club · Fictional Concept by Vyntrio Design</span>
            <span>Bengaluru · Singapore</span>
          </div>
        </footer>
      </div>
    </DemoShell>
  );
}
