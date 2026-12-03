import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioMediaProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function StudioMedia({
  src,
  alt,
  title,
  subtitle,
  className = '',
  imgClassName = '',
  priority = false,
}: StudioMediaProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#151515] via-[#1B1B1B] to-[#090909] p-6 text-[#F4F3EF] ${className}`}
      >
        <div className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 flex items-center justify-between text-xs text-[#999999]">
          <span className="font-mono uppercase tracking-[0.12em]">VYNTRIO ARCHIVE</span>
          <Layers className="h-4 w-4 text-[#C8FF00]" aria-hidden="true" />
        </div>
        <div className="relative z-10">
          {title && <p className="font-display text-2xl font-semibold tracking-tight">{title}</p>}
          {subtitle && <p className="mt-1 text-xs text-[#999999]">{subtitle}</p>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  );
}
