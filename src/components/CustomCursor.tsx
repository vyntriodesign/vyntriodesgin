import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/animations';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [mode, setMode] = useState<'default' | 'pointer' | 'view' | 'drag'>('default');
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine || prefersReducedMotion()) return;
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      const cursorType = target?.getAttribute('data-cursor');

      if (cursorType === 'drag') {
        setMode('drag');
        setLabel('Drag');
      } else if (cursorType === 'view') {
        setMode('view');
        setLabel('View');
      } else if (cursorType === 'pointer' || (e.target as HTMLElement | null)?.closest('a, button')) {
        setMode('pointer');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = mode === 'view' || mode === 'drag';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
          isExpanded
            ? 'h-14 w-14 border border-white/25 bg-[#121216]/90 text-white backdrop-blur-md shadow-lg'
            : mode === 'pointer'
              ? 'h-7 w-7 border border-white/50 bg-white/10'
              : 'h-3 w-3 border border-white/50 bg-white/15'
        }`}
      >
        {isExpanded && (
          <span className="text-[11px] font-medium tracking-tight text-white">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
