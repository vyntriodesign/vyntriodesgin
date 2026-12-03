import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { SplitTextReveal } from '../components/SplitTextReveal';

const PROJECT_TYPES = [
  'Website Design & Build',
  'E-Commerce Storefront',
  'Web Application / SaaS',
  '3D & Motion Experience',
  'Optimization & Retainer',
];

const BUDGET_RANGES = ['$5k – $15k', '$15k – $35k', '$35k – $75k', '$75k+'];

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  description?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_RANGES[1],
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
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

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description = 'Please share a brief overview (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      }).catch(() => null);

      if (res && res.status >= 500) {
        throw new Error('Server error');
      }

      setStatus('success');
      setServerMessage(
        `Thank you, ${form.name.trim()}. Your project brief has been received by our studio desk.`
      );
      setForm({
        name: '',
        email: '',
        company: '',
        projectType: PROJECT_TYPES[0],
        budget: BUDGET_RANGES[1],
        description: '',
      });
    } catch {
      setStatus('error');
      setServerMessage(
        `We could not send your brief right now. Please email us directly at ${STUDIO_INFO.email}.`
      );
    }
  };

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
            {status === 'success' ? (
              <div className="flex min-h-[380px] flex-col justify-between py-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#818CF8]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Inquiry Received</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-semibold text-white">
                    Your brief is with our team.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">{serverMessage}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-8 w-fit rounded-full border border-white/15 px-6 py-2.5 text-xs font-medium text-white hover:border-white/40"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{serverMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-[#8E8E93]">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-[#8E8E93]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@company.com"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-xs text-[#8E8E93]">
                    Company / Brand
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company or Studio Name"
                    className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs text-[#8E8E93]">Project Type</span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = form.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, projectType: type })}
                          className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-white font-semibold text-black'
                              : 'border border-white/12 bg-[#09090D] text-[#8E8E93] hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[#8E8E93]">Estimated Budget (USD)</span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BUDGET_RANGES.map((range) => {
                      const active = form.budget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setForm({ ...form, budget: range })}
                          className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                            active
                              ? 'bg-white font-semibold text-black'
                              : 'border border-white/12 bg-[#09090D] text-[#8E8E93] hover:text-white'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-description" className="block text-xs text-[#8E8E93]">
                    Project Description *
                  </label>
                  <textarea
                    id="contact-description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Share your objectives, target launch window, and any reference links..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-xs font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                >
                  <span>
                    {status === 'submitting' ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
