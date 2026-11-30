import { useState, useEffect } from 'react';
import {
  Percent,
  Sparkles,
  ClipboardList,
  AlertCircle,
  X,
  ChevronRight,
  ShieldCheck,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { navigate, PATHS } from '@/lib/router';

export function OnboardingTimelineBanner() {
  const { user, profile } = useAuth();
  const [dismissed, setDismissed] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  // Month determination logic:
  // For demonstration and production: check account age or global campaign date
  // Month 1 & 2: Broadcast to everyone
  // Month 3: Targeted prompt only if profile/survey is incomplete
  // Month 4: Grace window expires; prompt decision to complete or exit with principal refund
  const [campaignPhase, setCampaignPhase] = useState<'broadcast' | 'targeted' | 'exit_decision'>('broadcast');

  useEffect(() => {
    // Check local storage or user creation date
    const storedPhase = localStorage.getItem('jvlsd_campaign_phase');
    if (storedPhase === 'targeted' || storedPhase === 'exit_decision') {
      setCampaignPhase(storedPhase);
    } else {
      // Default to Broadcast Phase for the first 2 months of operation
      setCampaignPhase('broadcast');
    }
  }, []);

  const hasCompletedSurvey = localStorage.getItem('jvlsd_user_survey_completed') === 'true';
  const hasCompletedProfile = !!(profile?.full_name && profile?.mobile && profile?.addresses?.length);

  // If in targeted phase and user has already completed everything, hide banner
  if (campaignPhase !== 'broadcast' && hasCompletedSurvey && hasCompletedProfile) {
    return null;
  }

  if (dismissed) return null;

  return (
    <>
      <div className="bg-gradient-to-r from-emerald-950 via-[#0a3520] to-[#041c10] text-white py-2.5 px-4 sm:px-6 shadow-sm border-b border-gold-400/40">
        <div className="container-page flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gold-400/20 text-gold-300 border border-gold-400/30">
              <Percent className="h-4 w-4" />
            </span>
            <div>
              {campaignPhase === 'broadcast' ? (
                <p className="font-medium text-emerald-50">
                  <strong className="text-gold-300 font-extrabold uppercase tracking-wide">
                    SCAN. ORDER. SAVE 20% EVERY MONTH!
                  </strong>{' '}
                  <span className="hidden md:inline">
                    · Complete your quick Family Kitchen Profile in-app to unlock ongoing monthly wallet cashback &amp; tailored farm drops.
                  </span>
                </p>
              ) : (
                <p className="font-medium text-amber-200">
                  <strong className="text-amber-300 font-extrabold uppercase tracking-wide">
                    Action Required:
                  </strong>{' '}
                  Please complete your Family Profile &amp; Survey to sustain your monthly 20% wallet discount and personalized deliveries.
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {campaignPhase === 'exit_decision' ? (
              <button
                type="button"
                onClick={() => setShowExitModal(true)}
                className="rounded-lg bg-amber-400/20 hover:bg-amber-400/30 px-3 py-1 text-[11px] font-bold text-amber-200 border border-amber-300/40"
              >
                Review Account Status &amp; Exit Option
              </button>
            ) : (
              <a
                href="#/survey"
                className="inline-flex items-center gap-1 rounded-lg bg-gold-400 px-3 py-1 text-[11px] font-bold text-ink-950 hover:bg-gold-300 shadow-2xs transition-transform hover:scale-105 active:scale-95"
              >
                <span>Complete Family Profile</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="text-emerald-300 hover:text-white p-1"
              aria-label="Dismiss banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Month 4 Exit Policy & Fair Principal Refund Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-stone-200 animate-scale-in">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-ink-950">
                  Month 4 Account Review &amp; Exit Policy
                </h3>
                <p className="text-xs text-ink-500">Grace period expiry &amp; transparent refund terms.</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-amber-50/70 p-4 border border-amber-200 text-xs text-ink-800 space-y-2">
              <p className="font-bold text-amber-950">
                0+3 Months Grace Period Concluded:
              </p>
              <p className="leading-relaxed">
                As per JVLSD-FD policy, customer household profiling ensures advance farm planning without kitchen waste. If you prefer not to submit the family profile and survey, you are fully entitled to exit the platform cleanly.
              </p>
              <div className="mt-2 rounded-xl bg-white p-3 border border-amber-300">
                <p className="font-bold text-ink-950">Strict &amp; Fair Refund Formula:</p>
                <ul className="mt-1 list-disc list-inside text-ink-700 space-y-1">
                  <li><strong>100% of your loaded principal cash</strong> is refunded to your bank.</li>
                  <li>Promotional discounts, bonus points, or unearned promotional cashback are automatically forfeited back to JVLSD.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 pt-3 border-t border-stone-200">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="w-full sm:w-auto rounded-xl border border-stone-300 px-4 py-2 text-xs font-bold text-ink-700 hover:bg-stone-50"
              >
                Close
              </button>
              <a
                href="#/survey"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
              >
                <ClipboardList className="h-4 w-4" /> Complete Profile Now
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
