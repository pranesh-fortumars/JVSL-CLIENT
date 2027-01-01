import { Wallet, Sparkles, X } from 'lucide-react';

interface ShoppingBudgetPlannerProps {
  budget: number | null;
  onBudgetChange: (next: number | null) => void;
  cartSubtotal: number;
  eligibleProduceSubtotal: number;
  qualifyingThreshold?: number;
  discountRate?: number;
  monthlyCapRemaining?: number;
}

const PRESETS = [250, 500, 750, 1000];

export function ShoppingBudgetPlanner({
  budget,
  onBudgetChange,
  cartSubtotal,
  eligibleProduceSubtotal,
  qualifyingThreshold = 500,
  discountRate = 0.1,
  monthlyCapRemaining = 100,
}: ShoppingBudgetPlannerProps) {
  const budgetPct = budget && budget > 0 ? Math.min(100, Math.round((cartSubtotal / budget) * 100)) : 0;
  const remainingBudget = budget !== null ? budget - cartSubtotal : null;
  const overBudget = remainingBudget !== null && remainingBudget < 0 ? Math.abs(remainingBudget) : 0;

  const eligibilityPct = Math.min(100, Math.round((eligibleProduceSubtotal / qualifyingThreshold) * 100));
  const amountNeeded = Math.max(0, qualifyingThreshold - eligibleProduceSubtotal);
  const qualified = eligibleProduceSubtotal >= qualifyingThreshold;
  const estimatedDiscount = qualified
    ? Math.min(monthlyCapRemaining, Math.round(eligibleProduceSubtotal * discountRate))
    : 0;

  return (
    <div className="mb-6 rounded-3xl border border-emerald-200 bg-white p-5 shadow-soft space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#064E35]">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#064E35]">Plan Your Kitchen Shopping</h2>
            <p className="text-xs text-ink-500">
              Set an optional shopping budget and track your 10% produce discount eligibility live.
            </p>
          </div>
        </div>
        {budget !== null && (
          <button
            type="button"
            onClick={() => onBudgetChange(null)}
            className="inline-flex items-center gap-1 rounded-lg border border-ink-200 px-2.5 py-1 text-xs font-bold text-ink-600 hover:bg-stone-50"
          >
            <X className="h-3.5 w-3.5" /> Clear Budget
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[160px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-500">₹</span>
          <input
            type="number"
            min={0}
            step={50}
            placeholder="Enter planned budget (optional)"
            value={budget ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              onBudgetChange(val === '' ? null : Math.max(0, Number(val)));
            }}
            className="input-field pl-7 text-sm font-bold"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => onBudgetChange(amt)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold border transition-all ${
                budget === amt
                  ? 'bg-[#064E35] text-white border-[#064E35]'
                  : 'bg-white text-ink-700 border-ink-200 hover:border-emerald-300'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 pt-1">
        {/* Budget Progress */}
        <div className="rounded-2xl bg-stone-50 p-3.5 border border-ink-100 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-ink-700">Current Purchase Value</span>
            <span className="text-[#064E35]">₹{cartSubtotal.toFixed(0)}</span>
          </div>
          {budget !== null && budget > 0 ? (
            <>
              <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${overBudget > 0 ? 'bg-amber-500' : 'bg-[#16794B]'}`}
                  style={{ width: `${budgetPct}%` }}
                />
              </div>
              <p className={`text-[11px] font-semibold ${overBudget > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                {overBudget > 0
                  ? `₹${overBudget.toFixed(0)} over your ₹${budget} planned budget`
                  : `₹${(remainingBudget ?? 0).toFixed(0)} remaining in your ₹${budget} budget`}
              </p>
            </>
          ) : (
            <p className="text-[11px] text-ink-500">Shopping without a budget limit.</p>
          )}
        </div>

        {/* 10% Discount Eligibility */}
        <div className="rounded-2xl bg-emerald-50/60 p-3.5 border border-emerald-100 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="flex items-center gap-1 text-[#064E35]">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> 10% Produce Discount
            </span>
            <span className="text-[#064E35]">
              ₹{eligibleProduceSubtotal.toFixed(0)} / ₹{qualifyingThreshold}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-[#16794B] transition-all duration-300"
              style={{ width: `${eligibilityPct}%` }}
            />
          </div>
          <p className={`text-[11px] font-semibold ${qualified ? 'text-emerald-800' : 'text-amber-700'}`}>
            {qualified
              ? `Qualified! Estimated 10% discount: ₹${estimatedDiscount} (up to ₹${monthlyCapRemaining} monthly cap).`
              : `Add ₹${amountNeeded.toFixed(0)} more in eligible fruits & vegetables to qualify.`}
          </p>
        </div>
      </div>
    </div>
  );
}
