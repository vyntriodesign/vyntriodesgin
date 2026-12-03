import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../../lib/animations';
import { SplitTextReveal } from '../SplitTextReveal';

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-card-anim',
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current.startX = e.pageX - el.offsetLeft;
    dragState.current.scrollLeft = el.scrollLeft;
  };

  const onMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const targetScroll = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.3;
    gsap.to(trackRef.current, {
      scrollLeft: targetScroll,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: true,
    });
  };

  return (
    <section ref={sectionRef} className="bg-[#000000] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D0D11] px-3.5 py-1 text-[11px] font-medium text-[#8E8E93]">
            <MessageSquareQuote className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
            <span>Testimonials</span>
          </div>
          <SplitTextReveal
            as="h2"
            mode="char-split"
            text="What Our Clients Say"
            className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          />
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            delay={0.1}
            text="Sample illustrative client perspectives · Drag horizontally to explore"
            className="mt-2 text-xs text-[#8E8E93]"
          />
        </div>

        <div
          ref={trackRef}
          data-cursor="drag"
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUpOrLeave}
          onMouseLeave={onMouseUpOrLeave}
          onMouseMove={onMouseMove}
          className={`mt-12 flex gap-5 overflow-x-auto pb-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="testimonial-card-anim studio-card flex w-[300px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:w-[320px] lg:w-[calc(25%-15px)] lg:min-w-[285px]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] font-display text-sm font-semibold text-white">
                    {item.initials}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/80">
                    <span>{item.linkType}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#8E8E93]" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4">
                  <SplitTextReveal
                    as="h3"
                    mode="word-mask"
                    start="top 92%"
                    text={item.clientName}
                    className="font-display text-sm font-semibold text-white"
                  />
                  <p className="mt-0.5 text-xs text-[#8E8E93]">{item.designation}</p>
                </div>

                <SplitTextReveal
                  as="p"
                  mode="clip-mask"
                  start="top 92%"
                  delay={0.06}
                  text={item.quote}
                  className="mt-4 text-xs leading-relaxed text-[#E4E4E7]/85 sm:text-[13px]"
                />
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-3 text-[11px] text-[#8E8E93]">
                {item.company} · {item.location}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
