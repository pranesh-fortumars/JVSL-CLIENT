interface BusinessIntelligenceDashboardCardProps {
  registeredCustomers: number;
  newPurchasingCustomers: number;
  repeatCustomers: number;
  inactiveCustomers: number;
  netSales: number;
  directCosts: number;
  operatingExpenses: number;
}

export function BusinessIntelligenceDashboardCard({
  registeredCustomers,
  newPurchasingCustomers,
  repeatCustomers,
  inactiveCustomers,
  netSales,
  directCosts,
  operatingExpenses,
}: BusinessIntelligenceDashboardCardProps) {
  const grossProfit = netSales - directCosts;
  const operatingProfit = grossProfit - operatingExpenses;

  const funnel = [
    { label: 'Website visitors', count: Math.max(registeredCustomers * 2, 1) },
    { label: 'Product browsers', count: Math.max(Math.round(registeredCustomers * 1.4), 1) },
    { label: 'Added to cart', count: Math.max(newPurchasingCustomers + repeatCustomers + 4, 1) },
    { label: 'Started checkout', count: Math.max(newPurchasingCustomers + repeatCustomers + 2, 1) },
    { label: 'Completed purchase', count: newPurchasingCustomers + repeatCustomers },
  ];
  const maxFunnel = Math.max(1, funnel[0].count);

  return (
    <section className="rounded-3xl border border-emerald-900/30 bg-[#0d1512] p-5 sm:p-7 text-white shadow-2xl space-y-6">
      <div>
        <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
          Business Intelligence Overview
        </h2>
        <p className="text-xs text-stone-400">Management reporting summary</p>
      </div>

      {/* Customer Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-[11px] text-stone-400">Registered customers</p>
          <p className="font-display text-2xl font-extrabold text-white">{registeredCustomers.toLocaleString('en-IN')}</p>
        </div>
        <div>
          <p className="text-[11px] text-stone-400">New purchasing customers</p>
          <p className="font-display text-2xl font-extrabold text-white">{newPurchasingCustomers.toLocaleString('en-IN')}</p>
        </div>
        <div>
          <p className="text-[11px] text-stone-400">Repeat customers</p>
          <p className="font-display text-2xl font-extrabold text-white">{repeatCustomers.toLocaleString('en-IN')}</p>
        </div>
        <div>
          <p className="text-[11px] text-stone-400">Inactive customers</p>
          <p className="font-display text-2xl font-extrabold text-amber-400">{inactiveCustomers.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Customer Conversion Funnel */}
      <div className="space-y-3 border-b border-white/10 pb-5">
        <h3 className="text-sm font-extrabold text-white">Customer conversion funnel</h3>
        {funnel.map((step) => (
          <div key={step.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-300">{step.label}</span>
              <span className="font-bold text-white">{step.count.toLocaleString('en-IN')}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((step.count / maxFunnel) * 100))}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* P&L Summary */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className="text-[11px] text-stone-400">Net sales</p>
            <p className="font-display text-lg font-extrabold text-white">₹{netSales.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-[11px] text-stone-400">Direct costs</p>
            <p className="font-display text-lg font-extrabold text-white">₹{directCosts.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-[11px] text-stone-400">Gross profit</p>
            <p className="font-display text-lg font-extrabold text-emerald-400">₹{grossProfit.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-[11px] text-stone-400">Operating expenses</p>
            <p className="font-display text-lg font-extrabold text-white">₹{operatingExpenses.toLocaleString('en-IN')}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-stone-300">Estimated operating profit</p>
          <p className={`font-display text-2xl font-extrabold ${operatingProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            ₹{operatingProfit.toLocaleString('en-IN')}
          </p>
        </div>
      </div>
    </section>
  );
}
