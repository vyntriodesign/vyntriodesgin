interface CapabilityVisual3DProps {
  type: 'optics' | 'aperture' | 'orbital' | 'monolith';
}

export function CapabilityVisual3D({ type }: CapabilityVisual3DProps) {
  if (type === 'optics') {
    // Layered translucent concentric glass discs (01 Web Development)
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060608]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_68%)]"
        />
        <div className="capability-visual-layer relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          <div className="absolute h-44 w-44 -translate-x-10 translate-y-6 rounded-full border border-white/15 bg-gradient-to-br from-white/[0.06] via-white/[0.015] to-transparent shadow-[inset_0_1px_14px_rgba(255,255,255,0.1)] backdrop-blur-sm transition-transform duration-700 ease-out group-hover:-translate-x-12 sm:h-48 sm:w-48" />
          <div className="absolute h-44 w-44 translate-x-0 translate-y-0 rounded-full border border-white/22 bg-gradient-to-b from-white/[0.09] via-white/[0.02] to-transparent shadow-[inset_0_1px_16px_rgba(255,255,255,0.14)] backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-48 sm:w-48" />
          <div className="absolute h-44 w-44 translate-x-10 -translate-y-6 rounded-full border border-white/30 bg-gradient-to-tl from-white/[0.14] via-white/[0.03] to-transparent shadow-[inset_0_1px_20px_rgba(255,255,255,0.2)] backdrop-blur-md transition-transform duration-700 ease-out group-hover:translate-x-12 sm:h-48 sm:w-48" />
        </div>
      </div>
    );
  }

  if (type === 'aperture') {
    // Intersecting twin dark glass torus rings (02 E-Commerce & Growth / Marketing)
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060608]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_68%)]"
        />
        <div className="capability-visual-layer relative flex h-64 w-72 items-center justify-center sm:h-72 sm:w-80">
          {/* Left sculpted torus ring */}
          <div className="absolute -translate-x-12 h-40 w-40 rounded-full border-[18px] border-[#1A1A20] bg-transparent shadow-[0_0_0_1px_rgba(255,255,255,0.16),inset_0_2px_16px_rgba(255,255,255,0.14),0_20px_40px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:-translate-x-14 sm:h-44 sm:w-44 sm:border-[22px]" />
          {/* Right sculpted torus ring */}
          <div className="absolute translate-x-12 h-40 w-40 rounded-full border-[18px] border-[#22222A] bg-transparent shadow-[0_0_0_1px_rgba(255,255,255,0.22),inset_0_2px_20px_rgba(255,255,255,0.2),0_20px_40px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-out group-hover:translate-x-14 sm:h-44 sm:w-44 sm:border-[22px]" />
          {/* Center optical bridge */}
          <div className="h-14 w-14 rounded-full border border-white/20 bg-gradient-to-tr from-[#08080B] via-[#1C1C24] to-white/20 shadow-[0_0_28px_rgba(255,255,255,0.08)]" />
        </div>
      </div>
    );
  }

  if (type === 'orbital') {
    // Floating frosted sphere & orbital field (03 Design & Motion)
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060608]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.055),transparent_70%)]"
        />
        <div className="capability-visual-layer relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          <div className="absolute h-52 w-52 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute -top-1 left-8 h-12 w-12 rounded-full border border-white/15 bg-gradient-to-b from-white/[0.08] to-transparent backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1.5" />
          <div className="absolute right-6 bottom-6 h-16 w-16 rounded-full border border-white/15 bg-gradient-to-t from-white/[0.07] to-transparent backdrop-blur-sm transition-transform duration-700 group-hover:translate-y-1.5" />
          <div className="absolute left-6 bottom-10 h-9 w-9 rounded-full border border-white/20 bg-white/[0.04]" />
          <div className="relative h-24 w-24 rounded-full border border-white/30 bg-gradient-to-br from-white/30 via-[#1E1E26] to-[#08080A] shadow-[inset_0_2px_18px_rgba(255,255,255,0.3),0_18px_40px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:scale-110" />
        </div>
      </div>
    );
  }

  // Monolith isometric stacked plates (04 Software Development)
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060608]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.055),transparent_68%)]"
      />
      <div className="capability-visual-layer relative h-52 w-52 transition-transform duration-700 ease-out group-hover:-translate-y-2 sm:h-56 sm:w-56">
        <div className="absolute inset-0 translate-y-8 rotate-45 scale-y-[0.54] rounded-3xl border border-white/15 bg-gradient-to-br from-[#191920] to-[#0B0B0E] shadow-2xl" />
        <div className="absolute inset-3 translate-y-3 rotate-45 scale-y-[0.54] rounded-3xl border border-white/20 bg-gradient-to-br from-[#1F1F27] to-[#0E0E13] shadow-2xl" />
        <div className="absolute inset-6 -translate-y-2 rotate-45 scale-y-[0.54] rounded-2xl border border-white/25 bg-gradient-to-br from-[#262630] to-[#121218] shadow-2xl" />
        <div className="absolute inset-11 -translate-y-7 rotate-45 scale-y-[0.54] rounded-xl border border-white/40 bg-gradient-to-tr from-[#23232D] via-[#2C2C38] to-white/25 shadow-[0_14px_32px_rgba(0,0,0,0.95)]" />
      </div>
    </div>
  );
}
