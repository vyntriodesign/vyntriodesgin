import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SplitTextReveal } from './SplitTextReveal';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Works', path: '/works' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const { pathname } = useLocation();
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      stop();
    } else {
      document.body.style.overflow = '';
      start();
    }
    return () => {
      document.body.style.overflow = '';
      start();
    };
  }, [mobileOpen, stop, start]);

  // Entrance animation on header mount
  useEffect(() => {
    if (!headerRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: EASE_EDITORIAL }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  // Staggered GSAP entrance for mobile drawer items
  useEffect(() => {
    if (!mobileOpen || !drawerRef.current) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, yPercent: -3 },
        { opacity: 1, yPercent: 0, duration: 0.38, ease: EASE_EDITORIAL }
      );
      gsap.fromTo(
        '.mobile-nav-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.08,
          ease: EASE_EDITORIAL,
        }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <>
      <header ref={headerRef} className="pointer-events-none fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <div className="pointer-events-auto mx-auto flex max-w-[1040px] items-center justify-between gap-8 rounded-2xl border border-white/[0.1] bg-[#0B0B0E]/80 px-4 py-2.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.65)] sm:px-6">
          <Link
            to="/"
            data-cursor="pointer"
            className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-white"
            >
              <path
                d="M4 5L10.5 19L14 11.5L17.5 19L20 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>VYNTRIO</span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 text-xs font-medium">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  data-active={active ? 'true' : 'false'}
                  data-cursor="pointer"
                  className={`editorial-link py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active ? 'text-white' : 'text-[#8E8E93] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              data-cursor="pointer"
              className="hidden md:inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#141419] py-1.5 pr-1.5 pl-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-[#1B1B22]"
            >
              <span>Get In Touch</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#141419] text-white"
            >
              <span className="relative flex h-4 w-5 flex-col items-center justify-center">
                <span
                  className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    mobileOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-4 bg-current transition-opacity duration-200 ${
                    mobileOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    mobileOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#000000] px-6 pt-24 pb-8 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item, idx) => {
              const active = isActive(item.path);
              return (
                <div key={item.path} className="mobile-nav-item">
                  <Link
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between border-b border-white/10 py-4 font-display text-3xl font-semibold tracking-tight ${
                      active ? 'text-white' : 'text-[#8E8E93]'
                    }`}
                  >
                    <SplitTextReveal
                      as="span"
                      mode="word-mask"
                      triggerOnMount
                      delay={0.08 + idx * 0.05}
                      text={item.label}
                    />
                    <span className="font-mono text-xs text-[#8E8E93]">0{idx + 1}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          <div className="mobile-nav-item space-y-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="flex w-full items-center justify-between rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-black"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#8E8E93]">
              <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-white">
                {STUDIO_INFO.email}
              </a>
              <span>{STUDIO_INFO.locations}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
