import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Globe, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion, EASE_EDITORIAL } from '../lib/animations';
import { useSmoothScroll } from './SmoothScrollProvider';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CALENDAR_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '06:00 PM'];

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [selectedDay, setSelectedDay] = useState<number>(10);
  const [selectedTime, setSelectedTime] = useState<string>('11:30 AM');
  const [step, setStep] = useState<'calendar' | 'details' | 'confirmed'>('calendar');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;
    stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (!prefersReducedMotion() && backdropRef.current && cardRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power2.out' }
        );
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.95, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: EASE_EDITORIAL }
        );
      });
      return () => {
        ctx.revert();
        window.removeEventListener('keydown', onKeyDown);
        start();
      };
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      start();
    };
  }, [isOpen, onClose, stop, start]);

  const handleResetAndClose = () => {
    onClose();
    window.setTimeout(() => {
      setStep('calendar');
      setError('');
    }, 200);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        notes,
        day: `December ${selectedDay}, 2026`,
        time: selectedTime,
        timezone: STUDIO_INFO.timezone,
      }),
    }).catch(() => null);
    setStep('confirmed');
  };

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-md"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-3xl border border-white/15 bg-[#0C0C0F] p-6 text-white shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex items-center justify-center gap-1.5">
          <span
            className={`h-1.5 rounded-full transition-all ${
              step === 'calendar' ? 'w-5 bg-white' : 'w-1.5 bg-white/30'
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all ${
              step === 'details' ? 'w-5 bg-white' : 'w-1.5 bg-white/30'
            }`}
          />
          <span
            className={`h-1.5 rounded-full transition-all ${
              step === 'confirmed' ? 'w-5 bg-white' : 'w-1.5 bg-white/30'
            }`}
          />
        </div>

        {step === 'calendar' && (
          <div>
            <h2
              id="booking-modal-title"
              className="text-center font-display text-2xl font-semibold tracking-tight text-white"
            >
              Select a Day
            </h2>

            <div className="mt-6 flex items-center justify-between px-1">
              <button
                type="button"
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-medium text-white/90">December 2026</span>
              <button
                type="button"
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-y-2 text-center text-xs">
              {WEEK_DAYS.map((day) => (
                <span key={day} className="pb-1 font-medium text-[#8E8E93]">
                  {day}
                </span>
              ))}
              <span />
              {CALENDAR_DAYS.map((day) => {
                const isAvailable = day >= 4;
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => setSelectedDay(day)}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs tabular-nums transition-all ${
                      isSelected
                        ? 'bg-white font-semibold text-black shadow-sm'
                        : isAvailable
                          ? 'bg-white/[0.06] text-white hover:bg-white/20'
                          : 'cursor-not-allowed text-white/25'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="flex flex-wrap justify-center gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      selectedTime === slot
                        ? 'bg-white font-semibold text-black'
                        : 'border border-white/10 bg-white/5 text-white/75 hover:border-white/30'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#8E8E93]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{STUDIO_INFO.timezone}</span>
            </div>

            <button
              type="button"
              onClick={() => setStep('details')}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-xs font-semibold text-black transition-opacity hover:opacity-90"
            >
              <span>
                Continue · Dec {selectedDay}, {selectedTime}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 'details' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center">
              <h2
                id="booking-modal-title"
                className="font-display text-xl font-semibold text-white"
              >
                Discovery Call Details
              </h2>
              <p className="mt-1 font-mono text-xs text-[#8E8E93]">
                Dec {selectedDay}, 2026 · {selectedTime}
              </p>
            </div>

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="modal-name" className="block text-xs text-[#8E8E93]">
                Your Name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs text-[#8E8E93]">
                Work Email
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-xs text-[#8E8E93]">
                Project Focus (Optional)
              </label>
              <textarea
                id="modal-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Website redesign, 3D launch experience, or web app..."
                className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('calendar')}
                className="w-1/3 rounded-xl border border-white/15 py-3 text-xs font-medium text-white/80 hover:bg-white/5"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 rounded-xl bg-white py-3 text-xs font-semibold text-black hover:opacity-90"
              >
                Confirm Discovery Call
              </button>
            </div>
          </form>
        )}

        {step === 'confirmed' && (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-white" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-white">Call Requested</h2>
            <p className="mt-2 text-sm text-[#8E8E93]">
              We&apos;ve reserved{' '}
              <span className="text-white">
                Dec {selectedDay}, {selectedTime}
              </span>{' '}
              for <span className="text-white">{name}</span>. A calendar invite will be sent to{' '}
              <span className="text-white">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full rounded-xl bg-white py-3 text-xs font-semibold text-black"
            >
              Done
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleResetAndClose}
        aria-label="Close booking dialog"
        className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-white/80 transition-colors hover:border-white/40 hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
