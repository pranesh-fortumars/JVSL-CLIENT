import { useState } from 'react';
import { Wallet, Clock, Recycle, Leaf, Star, ChevronRight } from 'lucide-react';

interface CustomerValueDashboardCardProps {
  monthlySavings: number;
  timeSavedHours: number;
  plasticAvoidedGrams: number;
  produceWasteReducedKg: number;
  vegFruitSpend: number;
  dairySpend: number;
  deliverySpend: number;
  orderCount: number;
}

export function CustomerValueDashboardCard({
  monthlySavings,
  timeSavedHours,
  plasticAvoidedGrams,
  produceWasteReducedKg,
  vegFruitSpend,
  dairySpend,
  deliverySpend,
  orderCount,
}: CustomerValueDashboardCardProps) {
  const [showExperience, setShowExperience] = useState(false);
  const maxSpend = Math.max(1, vegFruitSpend, dairySpend, deliverySpend);

  return (
    <section className="rounded-3xl border border-emerald-900/30 bg-[#0d1512] p-5 sm:p-7 text-white shadow-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
            My Household Dashboard
          </h2>
          <p className="text-xs text-stone-400">Your monthly benefits · {orderCount} completed order(s)</p>
        </div>
      </div>

      {/* 4 Value Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1">
          <Wallet className="h-4 w-4 text-emerald-400" />
          <p className="text-xs text-stone-300 pt-1">Monthly savings</p>
          <p className="font-display text-2xl font-extrabold text-emerald-400">
            ₹{monthlySavings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-stone-400">Realised savings</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1">
          <Clock className="h-4 w-4 text-stone-300" />
          <p className="text-xs text-stone-300 pt-1">Time saved</p>
          <p className="font-display text-2xl font-extrabold text-white">
            {timeSavedHours.toFixed(1)} hrs
          </p>
          <p className="text-[11px] text-stone-400">Estimated this month</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1">
          <Recycle className="h-4 w-4 text-emerald-400" />
          <p className="text-xs text-stone-300 pt-1">Plastic avoided</p>
          <p className="font-display text-2xl font-extrabold text-white">
            {plasticAvoidedGrams} g
          </p>
          <p className="text-[11px] text-stone-400">Estimated contribution</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1">
          <Leaf className="h-4 w-4 text-emerald-400" />
          <p className="text-xs text-stone-300 pt-1">Produce waste reduced</p>
          <p className="font-display text-2xl font-extrabold text-white">
            {produceWasteReducedKg.toFixed(1)} kg
          </p>
          <p className="text-[11px] text-stone-400">Planned household portions</p>
        </div>
      </div>

      {/* My Finance */}
      <div className="border-t border-white/10 pt-4 space-y-3">
        <h3 className="text-sm font-extrabold text-white">My Finance</h3>
        {[
          { label: 'Vegetables & fruits', value: vegFruitSpend },
          { label: 'Milk & dairy', value: dairySpend },
          { label: 'Delivery expenses', value: deliverySpend },
        ].map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-300">{row.label}</span>
              <span className="font-bold text-white">₹{row.value.toLocaleString('en-IN')}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((row.value / maxSpend) * 100))}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* My Experience */}
      <div className="border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => setShowExperience((v) => !v)}
          className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Star className="h-4 w-4 text-amber-400" />
            <div>
              <p className="text-xs font-extrabold text-white">My Experience</p>
              <p className="text-[11px] text-stone-400">Reviews, feedback and service requests</p>
            </div>
          </div>
          <ChevronRight className={`h-4 w-4 text-stone-400 transition-transform ${showExperience ? 'rotate-90' : ''}`} />
        </button>
        {showExperience && (
          <p className="mt-2.5 text-[11px] text-stone-300 px-1">
            Rate freshness, packaging, and delivery punctuality after any completed order in your Order History tab.
          </p>
        )}
      </div>
    </section>
  );
}
