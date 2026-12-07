import { useState } from 'react';
import {
  TrendingUp,
  Bell,
  Users,
  MessageSquare,
  Gift,
  CheckCircle2,
  FileText,
  Send,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

type PeriodKey = 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'quarterly' | '6monthly' | 'yearly';

const PERIOD_DATA: Record<
  PeriodKey,
  { label: string; collections: number; supplies: number; visited: number; registered: number; activeFreq: string; topPref: string }
> = {
  daily: { label: 'Daily', collections: 18400, supplies: 12100, visited: 142, registered: 28, activeFreq: '1.0x / day', topPref: 'A2 Cow Milk & Leafy Greens' },
  weekly: { label: 'Weekly', collections: 124500, supplies: 81200, visited: 890, registered: 164, activeFreq: '4.2x / week', topPref: 'Daily Shaak & Bananas' },
  fortnightly: { label: 'Fortnightly', collections: 248000, supplies: 162000, visited: 1740, registered: 310, activeFreq: '8.5x / 15d', topPref: 'Milk, Curd & Tomato-Onion' },
  monthly: { label: 'Monthly', collections: 512000, supplies: 334000, visited: 3600, registered: 620, activeFreq: '18x / month', topPref: 'A2 Milk, Paneer & Seasonal Fruits' },
  quarterly: { label: 'Quarterly', collections: 1540000, supplies: 998000, visited: 10800, registered: 1850, activeFreq: '52x / qtr', topPref: '365-Day Staples & Dairy' },
  '6monthly': { label: '6-Monthly', collections: 3120000, supplies: 2010000, visited: 21500, registered: 3600, activeFreq: '104x / 6m', topPref: 'Full Kitchen Essentials' },
  yearly: { label: 'Yearly', collections: 6450000, supplies: 4120000, visited: 44000, registered: 7200, activeFreq: '210x / yr', topPref: 'Dairy, Fruits & Staples' },
};

const INITIAL_FEEDBACK = [
  { id: 'fb-1', head: 'Improvement', count: 14, note: 'Add 7:30 AM early slot option for school-going families', approved: true },
  { id: 'fb-2', head: 'Products', count: 22, note: 'Include fresh methi & palak in 250g cleaned bundles', approved: true },
  { id: 'fb-3', head: 'Delivery', count: 9, note: 'Ring bell once and leave at doorstep rack for quiet hours', approved: false },
  { id: 'fb-4', head: 'Packing', count: 11, note: 'Use breathable perforated paper bags for leafy greens', approved: true },
  { id: 'fb-5', head: 'Additional Kitchen Help', count: 6, note: 'Requesting pre-peeled garlic & ginger paste option (future)', approved: false },
];

const INITIAL_EMPLOYEES = [
  { id: 'emp-1', name: 'Ramesh Patel', role: 'Delivery Officer', attendance: '26/26 Days', leave: '0', salary: 18500 },
  { id: 'emp-2', name: 'Suresh Solanki', role: 'Hub Packing & QC', attendance: '25/26 Days', leave: '1', salary: 16000 },
];

export function AdminOpsSuite() {
  const [period, setPeriod] = useState<PeriodKey>('monthly');
  const [referralEnabled, setReferralEnabled] = useState(true);
  const [alertSent, setAlertSent] = useState<string | null>(null);
  const [feedbackList, setFeedbackList] = useState(INITIAL_FEEDBACK);
  const [slipMsg, setSlipMsg] = useState<string | null>(null);

  const stats = PERIOD_DATA[period];
  const netPnl = stats.collections - stats.supplies;

  const toggleFeedbackApproval = (id: string) => {
    setFeedbackList((prev) =>
      prev.map((f) => (f.id === id ? { ...f, approved: !f.approved } : f))
    );
  };

  return (
    <div className="mt-8 space-y-6 overflow-x-hidden">
      {/* 1. Collections vs Supplies P&L + Customer Frequency */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ink-100 pb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-ink-950 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-700" />
              Collections vs. Supplies P&amp;L &amp; Customer Frequency
            </h3>
            <p className="text-xs text-ink-500">
              Track daily, weekly, fortnightly, monthly, quarterly, 6-monthly &amp; yearly financials + customer preferences.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PERIOD_DATA) as PeriodKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPeriod(k)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                  period === k ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-ink-600 hover:bg-stone-200'
                }`}
              >
                {PERIOD_DATA[k].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-200">
            <p className="text-[11px] font-semibold text-emerald-800">Collections ({stats.label})</p>
            <p className="mt-1 font-display text-xl font-extrabold text-emerald-950">₹{stats.collections.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-2xl bg-stone-50 p-4 border border-ink-100">
            <p className="text-[11px] font-semibold text-ink-500">Supplies Cost</p>
            <p className="mt-1 font-display text-xl font-extrabold text-ink-900">₹{stats.supplies.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200">
            <p className="text-[11px] font-semibold text-amber-900">Net P&amp;L</p>
            <p className="mt-1 font-display text-xl font-extrabold text-emerald-700">+₹{netPnl.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-2xl bg-stone-50 p-4 border border-ink-100">
            <p className="text-[11px] font-semibold text-ink-500">Visited / Registered</p>
            <p className="mt-1 font-display text-xl font-extrabold text-ink-900">{stats.visited} / {stats.registered}</p>
            <p className="text-[10px] text-emerald-700 font-bold mt-0.5">Freq: {stats.activeFreq} · {stats.topPref}</p>
          </div>
        </div>
      </section>

      {/* 2. Last-Day Wallet Expiry Push Alerts + 3. Referral Scheme Toggle */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-amber-200 bg-amber-50/40 p-6 shadow-card space-y-3">
          <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
            <Bell className="h-5 w-5 text-amber-700" />
            Last-Day Wallet Discount Expiry Alerts
          </h3>
          <p className="text-xs text-ink-600">
            Automatically push reminders via <strong>SMS, WhatsApp, Email &amp; Instagram</strong> on the last day before customers lose their wallet discount, or when <strong>wallet balance nears / falls below ₹500</strong> to prevent service interruption.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {['SMS', 'WhatsApp', 'Email', 'Instagram'].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  setAlertSent(`Last-day wallet expiry alert triggered via ${ch}!`);
                  setTimeout(() => setAlertSent(null), 3000);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-ink-800"
              >
                <Send className="h-3 w-3" /> Push {ch}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setAlertSent('Low-balance (< ₹500) SMS & WhatsApp alert sent to customers!');
                setTimeout(() => setAlertSent(null), 3000);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-amber-700"
            >
              <Bell className="h-3 w-3" /> Low Balance (&lt; ₹500) SMS/WA
            </button>
          </div>
          {alertSent && <p className="text-xs font-bold text-emerald-800">{alertSent}</p>}
        </section>

        <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
              <Gift className="h-5 w-5 text-emerald-700" />
              Referral Scheme (Admin Toggle)
            </h3>
            <button
              type="button"
              onClick={() => setReferralEnabled((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800"
            >
              {referralEnabled ? <ToggleRight className="h-6 w-6 text-emerald-700" /> : <ToggleLeft className="h-6 w-6 text-ink-400" />}
              {referralEnabled ? 'Active' : 'Paused'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            When joined &amp; using the service continuously, <strong>both referrer &amp; referee receive 10 loyalty points (value ₹5)</strong> usable in the next order once the communicated threshold is reached.
          </p>
        </section>
      </div>

      {/* 4. Employee Registration, Attendance, Leave & Salary Slips */}
      <section className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
            <Users className="h-5 w-5 text-emerald-700" />
            Credit &amp; Employee Management (Attendance, Leave &amp; Salary Slips)
          </h3>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-ink-100">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-ink-600 uppercase text-[10px] font-bold">
              <tr>
                <th className="px-4 py-3">Employee</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Attendance</th>
                <th className="px-4 py-3">Leave</th>
                <th className="px-4 py-3 text-right">Salary (₹)</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {INITIAL_EMPLOYEES.map((emp) => (
                <tr key={emp.id}>
                  <td className="px-4 py-3 font-bold text-ink-900">{emp.name}</td>
                  <td className="px-4 py-3 text-ink-600">{emp.role}</td>
                  <td className="px-4 py-3 text-emerald-800 font-semibold">{emp.attendance}</td>
                  <td className="px-4 py-3">{emp.leave}</td>
                  <td className="px-4 py-3 text-right font-mono font-bold">₹{emp.salary.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSlipMsg(`Salary slip generated for ${emp.name} (₹${emp.salary.toLocaleString('en-IN')}).`);
                        setTimeout(() => setSlipMsg(null), 3000);
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                    >
                      <FileText className="h-3 w-3" /> Salary Slip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {slipMsg && <p className="text-xs font-bold text-emerald-800">{slipMsg}</p>}
      </section>

      {/* 5. AI + Human Validated Feedback & Master Approval */}
      <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-emerald-700" />
            AI + Human Validated Feedback (Master Approval &amp; Weekly Counts)
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            <ShieldCheck className="h-3.5 w-3.5" /> Weekly Update Cadence
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {feedbackList.map((fb) => (
            <div key={fb.id} className="rounded-2xl border border-ink-100 bg-stone-50/70 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-extrabold text-emerald-950">{fb.head}</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                  Count: {fb.count}
                </span>
              </div>
              <p className="text-xs text-ink-600">{fb.note}</p>
              <button
                type="button"
                onClick={() => toggleFeedbackApproval(fb.id)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${
                  fb.approved ? 'bg-emerald-700 text-white' : 'bg-white border border-ink-200 text-ink-700'
                }`}
              >
                <CheckCircle2 className="h-3 w-3" />
                {fb.approved ? 'Master Approved' : 'Pending Master Approval'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
