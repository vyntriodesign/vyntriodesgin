import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';

export default function ContactPage() {
  const pageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!pageRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-anim',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: EASE_EDITORIAL,
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="min-h-screen bg-[#000000] pt-36 pb-24 text-white">
      <section className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="border-b border-white/10 pb-10">
          <SplitTextReveal
            as="p"
            mode="clip-mask"
            triggerOnMount
            text="Start a Conversation"
            className="text-xs font-medium text-[#8E8E93]"
          />
          <SplitTextReveal
            as="h1"
            mode="char-split"
            triggerOnMount
            delay={0.08}
            textGradient
            text="Let's Build Something Unforgettable."
            className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] sm:text-6xl"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="contact-anim space-y-8 lg:col-span-5">
            <div>
              <SplitTextReveal
                as="h2"
                mode="word-mask"
                triggerOnMount
                delay={0.16}
                text="Direct Studio Desk"
                className="font-display text-xl font-semibold text-white"
              />
              <SplitTextReveal
                as="p"
                mode="clip-mask"
                triggerOnMount
                delay={0.22}
                text="Tell us about your timeline, business goals, and technical ambitions. We respond to new project inquiries within one business day."
                className="mt-2.5 text-sm leading-relaxed text-[#8E8E93]"
              />
            </div>

            <div className="space-y-5 border-t border-white/10 pt-7">
              <div>
                <p className="text-xs text-[#8E8E93]">Email</p>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-display text-xl font-semibold text-white hover:opacity-80"
                >
                  <span>{STUDIO_INFO.email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="text-xs text-[#8E8E93]">Locations</p>
                <p className="mt-1 text-sm text-white">{STUDIO_INFO.locations}</p>
                <p className="mt-0.5 text-xs text-[#8E8E93]">{STUDIO_INFO.timezone}</p>
              </div>
            </div>
          </div>

          <div className="contact-anim studio-card rounded-3xl p-6 sm:p-10 lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
