import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '../data/studioData';

interface HeroArchitectureDiagramProps {
  onSelectHub?: () => void;
}

export function HeroArchitectureDiagram({ onSelectHub }: HeroArchitectureDiagramProps) {
  const [activePillar, setActivePillar] = useState<string>('brand');

  return (
    <div className="relative mx-auto w-full max-w-[1060px] overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#050507] px-5 pt-10 pb-12 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:px-10 sm:pt-14 sm:pb-14">
      {/* Subtle radial spotlight behind center node */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#6366F1]/[0.09] blur-[80px]"
      />

      {/* Top 4 Notched Cards: Brand, Web, Motion, Marketing */}
      <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {ARCHITECTURE_PILLARS.map((pillar) => {
          const isActive = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onMouseEnter={() => setActivePillar(pillar.id)}
              onClick={() => setActivePillar(pillar.id)}
              className={`group relative flex h-28 flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:h-32 sm:p-5 ${
                isActive
                  ? 'border-white/25 bg-[#121218] shadow-[0_0_28px_rgba(99,102,241,0.16)]'
                  : 'border-white/[0.08] bg-[#0B0B0F] hover:border-white/20'
              }`}
            >
              {/* Signature folded corner accent */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-5 w-5 border-b border-l border-white/10 bg-[#050507]"
                style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
              />

              <div className="flex items-center justify-between">
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isActive ? 'bg-[#818CF8]' : 'bg-white/20 group-hover:bg-white/50'
                  }`}
                />
              </div>

              <div>
                <p className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                  {pillar.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#8E8E93] transition-colors group-hover:text-white/75">
                  {pillar.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Converging Animated Circuit Paths (Desktop / Tablet) */}
      <div className="relative hidden h-28 w-full sm:block" aria-hidden="true">
        <svg
          viewBox="0 0 1000 120"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Base dim tracks */}
          <path d="M125 0 V45 L200 72 H500 V115" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M375 0 V45 L410 72 H500" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M625 0 V45 L590 72 H500" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path d="M875 0 V45 L800 72 H500" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />

          {/* Active animated pulse tracks */}
          <path
            d="M125 0 V45 L200 72 H500 V115"
            stroke="rgba(129,140,248,0.65)"
            strokeWidth="1.75"
            className="circuit-flow"
          />
          <path
            d="M375 0 V45 L410 72 H500"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.75"
            className="circuit-flow"
          />
          <path
            d="M625 0 V45 L590 72 H500"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.75"
            className="circuit-flow"
          />
          <path
            d="M875 0 V45 L800 72 H500"
            stroke="rgba(129,140,248,0.65)"
            strokeWidth="1.75"
            className="circuit-flow"
          />
        </svg>
      </div>

      {/* Mobile vertical connector spacer */}
      <div className="mx-auto my-5 h-8 w-[1px] bg-gradient-to-b from-white/25 to-[#818CF8]/60 sm:hidden" />

      {/* Central "+ Your Business" Converging Pill Node */}
      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onClick={onSelectHub}
          data-cursor="pointer"
          className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#0F0F14] py-3 pr-6 pl-4 shadow-[0_0_40px_rgba(99,102,241,0.22)] transition-all duration-300 hover:border-white/35 hover:bg-[#16161E]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#818CF8] text-white shadow-[0_0_16px_rgba(99,102,241,0.6)] transition-transform duration-300 group-hover:rotate-90">
            <Plus className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-medium tracking-tight text-white sm:text-lg">
            Your Business
          </span>
        </button>
      </div>
    </div>
  );
}
