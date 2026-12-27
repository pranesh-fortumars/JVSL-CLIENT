import { useState } from 'react';
import { Shield, PauseCircle, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react';

interface AccountLifecycleCardProps {
  prepaidBalance: number;
  loyaltyRewardBalance: number;
}

export function AccountLifecycleCard({
  prepaidBalance,
  loyaltyRewardBalance,
}: AccountLifecycleCardProps) {
  const [status, setStatus] = useState<'ACTIVE' | 'DEACTIVATION_REQUESTED' | 'CLOSURE_REQUESTED'>('ACTIVE');
  const [reason, setReason] = useState('');
  const [confirmPermanent, setConfirmPermanent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  return (
    <section className="rounded-3xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-soft space-y-5">
      <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-700" />
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold text-[#064E35]">
              Privacy, Consent &amp; Account Lifecycle
            </h3>
            <p className="text-xs text-ink-500">Manage communication consent, temporary deactivation, or permanent closure</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 border border-emerald-200">
          {status.replace('_', ' ')}
        </span>
      </div>

      {/* Consent toggle */}
      <label className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-stone-50/70 p-3.5 text-xs cursor-pointer">
        <span>
          <strong className="text-ink-900 block">Optional Promotional &amp; Festival Reminders</strong>
          <span className="text-ink-500">You can withdraw marketing consent at any time.</span>
        </span>
        <input
          type="checkbox"
          checked={marketingConsent}
          onChange={(e) => setMarketingConsent(e.target.checked)}
          className="h-4 w-4 rounded border-emerald-400 text-emerald-700"
        />
      </label>

      {status === 'ACTIVE' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2.5">
            <p className="font-extrabold text-amber-950 flex items-center gap-1.5">
              <PauseCircle className="h-4 w-4 text-amber-700" /> Deactivate My Account (Temporary)
            </p>
            <p className="text-amber-900 leading-relaxed">
              Temporarily pauses new orders and promotional messages while preserving your Prepaid Cash Balance (₹{prepaidBalance}) and order history.
            </p>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Optional reason..."
              className="input w-full text-xs"
            />
            <button
              type="button"
              onClick={() => setStatus('DEACTIVATION_REQUESTED')}
              className="rounded-full border border-amber-400 bg-white px-4 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
            >
              Request Temporary Deactivation
            </button>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 space-y-2.5">
            <p className="font-extrabold text-rose-950 flex items-center gap-1.5">
              <Trash2 className="h-4 w-4 text-rose-700" /> Permanently Close My Account
            </p>
            <p className="text-rose-900 leading-relaxed">
              Initiates permanent closure &amp; eligible personal data deletion. Prepaid Cash Balance (₹{prepaidBalance}) is routed for settlement; non-encashable Loyalty Rewards (₹{loyaltyRewardBalance}) are handled per policy. Legally required tax/invoice records are retained.
            </p>
            <label className="flex items-start gap-2 text-[11px] font-semibold text-rose-950 cursor-pointer">
              <input
                type="checkbox"
                checked={confirmPermanent}
                onChange={(e) => setConfirmPermanent(e.target.checked)}
                className="mt-0.5 rounded border-rose-400 text-rose-700"
              />
              <span>I understand permanent closure cannot be undone.</span>
            </label>
            <button
              type="button"
              disabled={!confirmPermanent}
              onClick={() => setStatus('CLOSURE_REQUESTED')}
              className="rounded-full bg-rose-700 px-4 py-1.5 font-bold text-white disabled:opacity-40 hover:bg-rose-800"
            >
              Submit Permanent Closure Request
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-950 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            {status === 'DEACTIVATION_REQUESTED' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-bold">
                {status === 'DEACTIVATION_REQUESTED'
                  ? 'Temporary Deactivation Request Recorded'
                  : 'Permanent Account Closure & Wallet Settlement Request Recorded'}
              </p>
              <p className="mt-0.5 text-emerald-800">
                Our team will process your request and settle any eligible Prepaid Cash Balance (₹{prepaidBalance}) per policy.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStatus('ACTIVE')}
            className="shrink-0 rounded-full border border-emerald-300 bg-white px-3 py-1 font-bold text-emerald-900 hover:bg-emerald-100"
          >
            Withdraw Request
          </button>
        </div>
      )}
    </section>
  );
}
