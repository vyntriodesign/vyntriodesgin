import { FormEvent, useCallback, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Loader2 } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import {
  BUDGET_RANGES,
  EnquiryFormData,
  EnquiryFormErrors,
  EnquirySubmitResponse,
  PROJECT_TYPES,
  SubmissionStatus,
  enquiryFormSchema,
} from './EnquiryFormSchema';
import { EnquirySuccess } from './EnquirySuccess';
import { TurnstileWidget } from './TurnstileWidget';

const INITIAL_FORM: EnquiryFormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: PROJECT_TYPES[0],
  budget: BUDGET_RANGES[1],
  description: '',
  website: '',
};

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('IDLE');
  const [serverMessage, setServerMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [partialDelivery, setPartialDelivery] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const isSubmittingRef = useRef(false);

  const updateField = <K extends keyof EnquiryFormData>(
    field: K,
    value: EnquiryFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'ERROR') {
      setStatus('IDLE');
      setServerMessage('');
    }
  };

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
    setErrors((prev) => {
      if (!prev.turnstile) return prev;
      const next = { ...prev };
      delete next.turnstile;
      return next;
    });
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken('');
    setErrors((prev) => ({
      ...prev,
      turnstile: 'Security verification failed. Please retry the challenge.',
    }));
  }, []);

  const resetTurnstile = useCallback(() => {
    setTurnstileToken('');
    setTurnstileResetKey((k) => k + 1);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === 'SUBMITTING') return;

    setStatus('VALIDATING');
    setServerMessage('');

    const parsed = enquiryFormSchema.safeParse(form);
    const nextErrors: EnquiryFormErrors = {};

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof EnquiryFormData | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
    }

    if (!turnstileToken) {
      nextErrors.turnstile = 'Please complete the security verification.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('IDLE');
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setStatus('ERROR');
      setServerMessage(
        `Enquiry service is not configured yet. Please email us directly at ${STUDIO_INFO.email}.`
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('SUBMITTING');

    try {
      const idempotencyKey =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

      const { data, error } = await supabase.functions.invoke<EnquirySubmitResponse>(
        'submit-enquiry',
        {
          body: {
            ...parsed.data,
            turnstileToken,
            idempotencyKey,
          },
        }
      );

      if (error || !data?.ok) {
        throw new Error(
          data?.error || error?.message || 'Unable to submit your enquiry right now.'
        );
      }

      setStatus('SUCCESS');
      setReferenceId(data.referenceId ?? '');
      setPartialDelivery(Boolean(data.partialDelivery));
      setServerMessage(
        data.message ||
          `Thank you, ${parsed.data?.name ?? 'there'}. Your project brief has been received by our studio desk.`
      );
      setForm(INITIAL_FORM);
      setErrors({});
      resetTurnstile();
    } catch (err) {
      setStatus('ERROR');
      const message =
        err instanceof Error && err.message
          ? err.message
          : `We could not send your brief right now. Please email us directly at ${STUDIO_INFO.email}.`;
      setServerMessage(message);
      resetTurnstile();
    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (status === 'SUCCESS') {
    return (
      <EnquirySuccess
        message={serverMessage}
        referenceId={referenceId}
        partialDelivery={partialDelivery}
        onReset={() => {
          setStatus('IDLE');
          setReferenceId('');
          setPartialDelivery(false);
          setServerMessage('');
        }}
      />
    );
  }

  const isBusy = status === 'SUBMITTING' || status === 'VALIDATING';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === 'ERROR' && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      {/* Honeypot field — hidden from humans, traps automated bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs text-[#8E8E93]">
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Aarav Mehta"
            className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#6366F1] focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs text-[#8E8E93]">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="aarav@company.com"
            className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#6366F1] focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-xs text-[#8E8E93]">
            Phone Number (with country code) *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#6366F1] focus:outline-none"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs text-[#8E8E93]">
            Company / Brand
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'contact-company-error' : undefined}
            value={form.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Company or Studio Name"
            className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#6366F1] focus:outline-none"
          />
          {errors.company && (
            <p id="contact-company-error" className="mt-1.5 text-xs text-red-400">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div>
        <span className="block text-xs text-[#8E8E93]">Project Type *</span>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Project Type">
          {PROJECT_TYPES.map((type) => {
            const active = form.projectType === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => updateField('projectType', type)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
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
        {errors.projectType && (
          <p className="mt-1.5 text-xs text-red-400">{errors.projectType}</p>
        )}
      </div>

      <div>
        <span className="block text-xs text-[#8E8E93]">Estimated Budget (USD) *</span>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Estimated Budget">
          {BUDGET_RANGES.map((range) => {
            const active = form.budget === range;
            return (
              <button
                key={range}
                type="button"
                aria-pressed={active}
                onClick={() => updateField('budget', range)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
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
        {errors.budget && (
          <p className="mt-1.5 text-xs text-red-400">{errors.budget}</p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="contact-description" className="block text-xs text-[#8E8E93]">
            Project Brief *
          </label>
          <span className="text-[11px] text-[#8E8E93]">
            {form.description.trim().length} / 2000
          </span>
        </div>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'contact-description-error' : undefined}
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="Tell us about your brand, project goals, timeline, and what you want to achieve..."
          className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#6366F1] focus:outline-none"
        />
        {errors.description && (
          <p id="contact-description-error" className="mt-1.5 text-xs text-red-400">
            {errors.description}
          </p>
        )}
      </div>

      <div>
        <TurnstileWidget
          onVerify={handleTurnstileVerify}
          onExpire={handleTurnstileExpire}
          onError={handleTurnstileError}
          resetKey={turnstileResetKey}
        />
        {errors.turnstile && (
          <p className="mt-1.5 text-xs text-red-400">{errors.turnstile}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isBusy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {isBusy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Brief...</span>
          </>
        ) : (
          <>
            <span>Submit Project Brief</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
