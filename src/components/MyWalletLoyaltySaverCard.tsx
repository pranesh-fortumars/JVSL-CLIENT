import { useState } from 'react';
import { Wallet, Gift, CheckCircle2, Lock, ChevronDown, ChevronUp } from 'lucide-react';
import { LOYALTY_SAVER_CONFIG, type MonthlyLoyaltyState } from '@/lib/loyaltyEngine';

interface MyWalletLoyaltySaverCardProps {
  prepaidBalance: number;
  loyaltyRewardBalance: number;
  nextExpiryAmount?: number;
  nextExpiryDateLabel?: string;
  monthlyState: MonthlyLoyaltyState;
  pendingFailedDeliveryFee?: number;
  onAddMoney?: () => void;
}

export function MyWalletLoyaltySaverCard({
  prepaidBalance,
  loyaltyRewardBalance,
  nextExpiryAmount = 0,
  nextExpiryDateLabel,
  monthlyState,
  pendingFailedDeliveryFee = 0,
  onAddMoney,
}: MyWalletLoyaltySaverCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const activeCap = monthlyState.super_saver_unlocked
    ? LOYALTY_SAVER_CONFIG.superSaverMonthlyCap
    : monthlyState.monthly_cap || LOYALTY_SAVER_CONFIG.standardMonthlyCap;

  const savingsPct = Math.min(100, Math.round((monthlyState.monthly_savings_earned / activeCap) * 100));
  const remainingAllowance = Math.max(0, activeCap - monthlyState.monthly_savings_earned);

  const superSaverTarget = LOYALTY_SAVER_CONFIG.superSaverSpendThreshold;
  const superSaverPct = Math.min(100, Math.round((monthlyState.monthly_produce_spend / superSaverTarget) * 100));
  const remainingForSuperSaver = Math.max(0, superSaverTarget - monthlyState.monthly_produce_spend);

  return (
    <section className="rounded-3xl border border-emerald-900/30 bg-[#0d1512] p-5 sm:p-7 text-white shadow-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg sm:text-xl font-extrabold flex items-center gap-2 text-white">
          <Wallet className="h-5 w-5 text-emerald-400" /> My Wallet &amp; Loyalty Saver
        </h2>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
          {monthlyState.super_saver_unlocked ? 'Super-Saver Tier' : 'Standard Saver'}
        </span>
      </div>

      {/* Dual Wallet Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-300">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Wallet className="h-3.5 w-3.5 text-emerald-400" /> Prepaid Cash Balance
            </span>
            {onAddMoney && (
              <button
                type="button"
                onClick={onAddMoney}
                className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-emerald-500"
              >
                + Add Money
              </button>
            )}
          </div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-400">
            ₹{prepaidBalance.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-stone-400">Your loaded cash. Never expires.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-300">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Gift className="h-3.5 w-3.5 text-amber-400" /> Loyalty Reward Balance
            </span>
            <span className="text-[10px] font-semibold text-stone-400">45-day FIFO</span>
          </div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            ₹{loyaltyRewardBalance.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-amber-400">
            {loyaltyRewardBalance > 0 && nextExpiryAmount > 0 && nextExpiryDateLabel
              ? `₹${nextExpiryAmount} expiring on ${nextExpiryDateLabel}`
              : 'Earn 10% cashback on ₹250+ veg & fruit orders'}
          </p>
        </div>
      </div>

      {pendingFailedDeliveryFee > 0 && (
        <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-200">
          <strong>Pending Failed-Delivery Fee:</strong> ₹{pendingFailedDeliveryFee} (will be disclosed at your next eligible checkout).
        </div>
      )}

      {/* Monthly Saver Status Banner */}
      <div className="border-t border-white/10 pt-4 space-y-3">
        {monthlyState.monthly_saver_unlocked ? (
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Monthly Saver Active — Earning 10% cashback on ₹250+ veg &amp; fruit orders.
            </p>
            {remainingAllowance === 0 && !monthlyState.super_saver_unlocked && (
              <p className="text-[11px] text-amber-300">
                Monthly ₹250 cap reached. Unlock Super-Saver (₹3,500 spend) for a ₹500 cap.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
              <Lock className="h-4 w-4 shrink-0" />
              Order ₹500+ in veggies &amp; fruits to get 10% instant off &amp; unlock 10% wallet cashback this month.
            </p>
            <p className="text-[11px] text-stone-400">Anchor instant discount is capped at ₹50.</p>
          </div>
        )}

        {/* Monthly Savings Progress */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-300">Monthly savings</span>
            <span className="font-extrabold text-white">
              Saved ₹{monthlyState.monthly_savings_earned} of ₹{activeCap} this month
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${savingsPct}%` }}
            />
          </div>
          <p className="text-[11px] text-stone-400">
            ₹{remainingAllowance} remaining savings allowance this month
          </p>
        </div>

        {/* Super-Saver Progress */}
        <div className="space-y-1.5 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-300">Super-Saver progress</span>
            <span className="font-extrabold text-amber-300">
              ₹{monthlyState.monthly_produce_spend.toLocaleString('en-IN')} of ₹{superSaverTarget.toLocaleString('en-IN')} eligible produce spend
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-500"
              style={{ width: `${superSaverPct}%` }}
            />
          </div>
          <p className="text-[11px] text-stone-400">
            {monthlyState.super_saver_unlocked
              ? 'Super-Saver Unlocked — Your monthly savings cap is now ₹500.'
              : `Spend ₹${remainingForSuperSaver.toLocaleString('en-IN')} more on veg & fruits this month to unlock the ₹500 savings cap.`}
          </p>
        </div>
      </div>

      {/* Expandable Details */}
      <div className="border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => setShowDetails((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200"
        >
          {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showDetails ? 'Hide How Monthly Saver Works' : 'How Monthly Saver & 45-Day Expiry Works'}
        </button>
        {showDetails && (
          <ul className="mt-2.5 space-y-1.5 text-[11px] text-stone-300 list-disc pl-4">
            <li>Prepaid Cash Balance never expires and is never reset at month-end.</li>
            <li>Loyalty Reward Balance is non-withdrawable, non-transferable, and expires 45 days after each credit (FIFO redemption up to ₹100/order).</li>
            <li>Only fresh vegetables &amp; fruits count toward the ₹500 anchor, ₹250 cashback threshold, and ₹3,500 Super-Saver tier (dairy &amp; delivery charges excluded).</li>
          </ul>
        )}
      </div>
    </section>
  );
}
