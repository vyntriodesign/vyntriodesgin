import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export interface DemoComponentProps {
  isPreview?: boolean;
}

interface DemoShellProps {
  demoName: string;
  slug: string;
  isPreview?: boolean;
  children: ReactNode;
}

export function DemoShell({ demoName, slug, isPreview = false, children }: DemoShellProps) {
  if (isPreview) {
    return <div className="w-full overflow-hidden">{children}</div>;
  }

  return (
    <div className="min-h-screen w-full">
      {/* Slim studio navigation return bar kept strictly separate from the demo UI */}
      <div className="sticky top-0 z-[80] flex h-10 items-center justify-between border-b border-white/10 bg-[#050507]/95 px-4 text-xs text-[#A1A1AA] backdrop-blur-md sm:px-6">
        <Link
          to="/works"
          className="inline-flex items-center gap-2 font-medium text-white transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Vyntrio Works</span>
        </Link>

        <span className="hidden text-[11px] text-[#8E8E93] sm:inline">
          Fictional Concept Demo · {demoName}
        </span>

        <Link
          to={`/works/${slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-white whitespace-nowrap shrink-0"
        >
          <span>Case Study &amp; Previews</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {children}
    </div>
  );
}
