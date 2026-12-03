import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';

export function Preloader() {
  const [mounted, setMounted] = useState(() => {
    if (typeof window !== 'undefined') {
      if (
        window.location.pathname.startsWith('/demo/') ||
        window.location.search.includes('preview=1')
      ) {
        return false;
      }
    }
    return !prefersReducedMotion();
  });
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mounted || !overlayRef.current) return;

    const ctx = gsap.context(() => {
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 0.9,
          repeat: -1,
          ease: 'none',
        });
      }

      gsap.to(overlayRef.current, {
        opacity: 0,
        yPercent: -6,
        duration: 0.45,
        delay: 0.18,
        ease: EASE_EDITORIAL,
        onComplete: () => setMounted(false),
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#000000]"
    >
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div
          ref={ringRef}
          className="absolute inset-0 rounded-full border-t border-r border-white/75"
        />
      </div>
    </div>
  );
}
