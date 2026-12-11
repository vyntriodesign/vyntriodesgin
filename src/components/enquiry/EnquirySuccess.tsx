import { CheckCircle2 } from 'lucide-react';

interface EnquirySuccessProps {
  message: string;
  referenceId: string;
  partialDelivery?: boolean;
  onReset: () => void;
}

export function EnquirySuccess({
  message,
  referenceId,
  partialDelivery = false,
  onReset,
}: EnquirySuccessProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[380px] flex-col justify-between py-4"
    >
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#818CF8]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Inquiry Received</span>
        </div>

        <h2 className="mt-4 font-display text-3xl font-semibold text-white">
          Your brief is with our team.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[#8E8E93]">{message}</p>

        {referenceId && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
              Reference ID
            </span>
            <span className="font-mono text-xs font-medium text-[#818CF8]">
              {referenceId}
            </span>
          </div>
        )}

        {partialDelivery && (
          <p className="mt-4 text-xs leading-relaxed text-amber-300/90">
            Your enquiry was delivered to our studio desk, though the automated confirmation
            email could not be sent right now.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-8 w-fit rounded-full border border-white/15 px-6 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
      >
        Send Another Brief
      </button>
    </div>
  );
}
