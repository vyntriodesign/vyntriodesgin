import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { DemoProjectSpec } from '../data/demoProjects';
import { StudioMedia } from './StudioMedia';

interface DemoViewportPreviewProps {
  demo: DemoProjectSpec;
  mode: 'desktop' | 'mobile';
}

/**
 * Renders the actual implemented demo website inside a true 1440x900 desktop
 * or 390x844 mobile viewport iframe, scaled proportionally to fit its container.
 * Using a same-origin ?preview=1 iframe ensures authentic media-query breakpoints.
 */
export function DemoViewportPreview({ demo, mode }: DemoViewportPreviewProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(mode === 'desktop' ? 960 : 320);
  const [loaded, setLoaded] = useState(false);

  const targetWidth = mode === 'desktop' ? 1440 : 390;
  const targetHeight = mode === 'desktop' ? 900 : 844;

  useEffect(() => {
    setLoaded(false);
  }, [demo.slug, mode]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setContainerWidth(rect.width);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  const scale = Math.min(1, containerWidth / targetWidth);
  const scaledHeight = Math.round(targetHeight * scale);

  if (mode === 'mobile') {
    return (
      <div className="mx-auto w-full max-w-[330px]">
        <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#07070A] p-2.5 shadow-2xl">
          {/* Phone top speaker bar */}
          <div className="mb-2 flex items-center justify-between px-3 pt-1 text-[10px] text-[#8E8E93]">
            <span className="font-mono">390 × 844</span>
            <span className="h-1.5 w-12 rounded-full bg-white/15" aria-hidden="true" />
            <span className="truncate max-w-[90px] text-right">{demo.name}</span>
          </div>

          <div
            ref={hostRef}
            className="relative w-full overflow-hidden rounded-[1.45rem] border border-white/10"
            style={{ height: `${scaledHeight}px`, backgroundColor: demo.palette.bg }}
          >
            {!loaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#09090D]">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-white/80" />
                <span className="font-mono text-[10px] text-[#8E8E93]">Loading mobile view…</span>
              </div>
            )}
            <iframe
              key={`${demo.slug}-mobile`}
              src={`/demo/${demo.slug}?preview=1`}
              title={`${demo.name} live mobile preview`}
              loading="lazy"
              tabIndex={-1}
              onLoad={() => setLoaded(true)}
              style={{
                width: `${targetWidth}px`,
                height: `${targetHeight}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              className="pointer-events-none select-none border-0"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/15 bg-[#060608] shadow-2xl">
      {/* Realistic browser window header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0C0C10] px-4 py-3 text-xs text-[#8E8E93] sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" aria-hidden="true" />
          <span className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#060608] px-2.5 py-1 font-mono text-[11px] text-white/80">
            <Lock className="h-2.5 w-2.5 text-[#8E8E93]" aria-hidden="true" />
            <span>{demo.desktopUrl}</span>
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-[#8E8E93] sm:inline">1440 × 900</span>
      </div>

      <div
        ref={hostRef}
        className="relative w-full overflow-hidden"
        style={{ height: `${scaledHeight}px`, backgroundColor: demo.palette.bg }}
      >
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#09090D]">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/15 border-t-white/80" />
            <span className="font-mono text-[11px] text-[#8E8E93]">Rendering desktop layout…</span>
          </div>
        )}
        <iframe
          key={`${demo.slug}-desktop`}
          src={`/demo/${demo.slug}?preview=1`}
          title={`${demo.name} live desktop preview`}
          loading="lazy"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          style={{
            width: `${targetWidth}px`,
            height: `${targetHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="pointer-events-none select-none border-0"
        />
      </div>
    </div>
  );
}

interface DemoCardThumbnailProps {
  demo: DemoProjectSpec;
  heightClass?: string;
}

/**
 * Lightweight card preview window displaying bespoke brand imagery inside a styled browser bezel.
 */
export function DemoCardThumbnail({
  demo,
  heightClass = 'h-56 sm:h-64',
}: DemoCardThumbnailProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-white/[0.08] bg-[#08080B] ${heightClass}`}
    >
      {/* Top browser chrome strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#0D0D12]/90 px-3.5 py-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: demo.palette.accent }}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] text-white/75">{demo.desktopUrl}</span>
        </div>
        <span className="font-mono text-[10px] text-[#8E8E93]">{demo.index}</span>
      </div>

      {/* Bespoke visual hero frame */}
      <div className="relative h-[calc(100%-33px)] w-full overflow-hidden">
        <StudioMedia
          src={demo.heroImage}
          alt={`${demo.name} — ${demo.industry} concept website preview`}
          title={demo.name}
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-transparent to-black/20" />

        {/* Subtle brand specimen strip */}
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-3">
          <span
            className="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md"
            style={{
              backgroundColor: `${demo.palette.bg}CC`,
              color: demo.palette.text,
            }}
          >
            {demo.name}
          </span>
          <span className="text-[10px] font-medium text-white/75">
            Interactive Demo Concept
          </span>
        </div>
      </div>
    </div>
  );
}
