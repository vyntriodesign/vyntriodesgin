import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/studioData';
import { SplitTextReveal } from './SplitTextReveal';

interface FooterProps {
  onOpenBooking?: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] text-white">
      <div className="mx-auto max-w-[1260px] px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-12">
          {/* Left Brand Block matching Dialedweb 00:10 */}
          <div className="space-y-4 md:col-span-6">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <svg
                width="26"
                height="26"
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
              <span className="font-display text-3xl font-semibold tracking-[-0.03em]">
                {STUDIO_INFO.brandName}
              </span>
            </Link>

            <SplitTextReveal
              as="p"
              mode="clip-mask"
              start="top 96%"
              text={STUDIO_INFO.tagline}
              className="max-w-sm text-xs leading-relaxed text-[#8E8E93]"
            />

            <div className="space-y-1 pt-3 text-xs text-[#8E8E93]">
              <p>{STUDIO_INFO.address}</p>
              <p>{STUDIO_INFO.phone}</p>
              <p>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  {STUDIO_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-3.5 md:col-span-3">
            <SplitTextReveal
              as="h3"
              mode="clip-mask"
              start="top 96%"
              text="Company"
              className="text-xs font-medium text-[#8E8E93]"
            />
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/" className="text-white/80 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/works" className="text-white/80 transition-colors hover:text-white">
                  Works
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  Get In Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Capabilities Links */}
          <div className="space-y-3.5 md:col-span-3">
            <SplitTextReveal
              as="h3"
              mode="clip-mask"
              start="top 96%"
              text="Capabilities"
              className="text-xs font-medium text-[#8E8E93]"
            />
            <ul className="space-y-2.5 text-xs">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/contact"
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Monochrome Socials */}
        <div className="flex flex-col items-start justify-between gap-4 pt-7 text-xs text-[#8E8E93] sm:flex-row sm:items-center">
          <p>{STUDIO_INFO.copyright}</p>
          <div className="flex items-center gap-5">
            {STUDIO_INFO.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#8E8E93] transition-colors hover:text-white"
              >
                <span>{social.name}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
