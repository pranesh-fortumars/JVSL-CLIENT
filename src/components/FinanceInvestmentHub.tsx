import { useState, useMemo } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Plus,
  Landmark,
  BarChart3,
  Target,
  AlertTriangle,
  PlayCircle,
  Users,
  BookOpen,
} from 'lucide-react';

type FamilyInvestment = {
  id: string;
  member: string;
  bankOrPlatform: string;
  assetType: 'FD / RD' | 'Mutual Funds' | 'Equity / Stocks' | 'Gold / SGB' | 'PPF / NPS';
  invested: number;
  currentValue: number;
};

type PaperTrade = {
  id: string;
  symbol: string;
  style: 'Long-Term' | 'Swing' | 'Intraday';
  entryPrice: number;
  currentPrice: number;
  qty: number;
  stopLoss: number;
  target: number;
  signal: 'STRONG BUY' | 'BUY ON DIP' | 'HOLD / TRAIL SL';
  indicators: string;
};

const INITIAL_INVESTMENTS: FamilyInvestment[] = [
  { id: 'inv-1', member: 'Self (Primary)', bankOrPlatform: 'HDFC Bank / Zerodha', assetType: 'Equity / Stocks', invested: 250000, currentValue: 294500 },
  { id: 'inv-2', member: 'Spouse', bankOrPlatform: 'SBI / YONO', assetType: 'FD / RD', invested: 150000, currentValue: 161200 },
  { id: 'inv-3', member: 'Parents', bankOrPlatform: 'ICICI Bank', assetType: 'Mutual Funds', invested: 300000, currentValue: 348000 },
];

const INITIAL_PAPER_TRADES: PaperTrade[] = [
  {
    id: 'pt-1',
    symbol: 'RELIANCE',
    style: 'Swing',
    entryPrice: 2920,
    currentPrice: 2985,
    qty: 20,
    stopLoss: 2860,
    target: 3120,
    signal: 'STRONG BUY',
    indicators: '20 EMA Breakout · RSI 58 · High Volume · Strong ROE',
  },
  {
    id: 'pt-2',
    symbol: 'TCS',
    style: 'Long-Term',
    entryPrice: 3890,
    currentPrice: 3940,
    qty: 15,
    stopLoss: 3760,
    target: 4250,
    signal: 'BUY ON DIP',
    indicators: '200 EMA Support · Bullish Divergence · Debt-Free Fundamental',
  },
  {
    id: 'pt-3',
    symbol: 'HDFCBANK',
    style: 'Swing',
    entryPrice: 1640,
    currentPrice: 1672,
    qty: 30,
    stopLoss: 1595,
    target: 1760,
    signal: 'HOLD / TRAIL SL',
    indicators: '50 EMA Cross · Cup & Handle · Healthy NIM',
  },
];

export function FinanceInvestmentHub() {
  const [activeTab, setActiveTab] = useState<'tracker' | 'paper-trading'>('tracker');
  const [investments, setInvestments] = useState<FamilyInvestment[]>(INITIAL_INVESTMENTS);
  const [paperTrades, setPaperTrades] = useState<PaperTrade[]>(INITIAL_PAPER_TRADES);
  const [virtualCash, setVirtualCash] = useState<number>(1000000);

  // Add investment form state
  const [member, setMember] = useState('Self (Primary)');
  const [bank, setBank] = useState('');
  const [assetType, setAssetType] = useState<FamilyInvestment['assetType']>('Mutual Funds');
  const [amount, setAmount] = useState('');

  const totals = useMemo(() => {
    const totalInvested = investments.reduce((s, i) => s + i.invested, 0);
    const totalCurrent = investments.reduce((s, i) => s + i.currentValue, 0);
    const gain = totalCurrent - totalInvested;
    const gainPct = totalInvested > 0 ? ((gain / totalInvested) * 100).toFixed(1) : '0.0';
    return { totalInvested, totalCurrent, gain, gainPct };
  }, [investments]);

  const paperSummary = useMemo(() => {
    const totalPnl = paperTrades.reduce((s, t) => s + (t.currentPrice - t.entryPrice) * t.qty, 0);
    return { totalPnl };
  }, [paperTrades]);

  const handleAddInvestment = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!bank.trim() || !num || num <= 0) return;
    setInvestments((prev) => [
      ...prev,
      {
        id: `inv-${Date.now()}`,
        member,
        bankOrPlatform: bank.trim(),
        assetType,
        invested: num,
        currentValue: num,
      },
    ]);
    setBank('');
    setAmount('');
  };

  const handleVirtualBuy = (trade: PaperTrade) => {
    const cost = trade.currentPrice * 5;
    if (virtualCash < cost) return;
    setVirtualCash((c) => c - cost);
    setPaperTrades((prev) =>
      prev.map((t) => (t.id === trade.id ? { ...t, qty: t.qty + 5 } : t))
    );
  };

  return (
    <section className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-ink-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
            <Landmark className="h-3.5 w-3.5" /> Safebox-Inspired Family Finance &amp; Paper Trading
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink-950">
            Family Investment Tracker &amp; Virtual Trading Academy
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-ink-600">
            Track all family investments across every bank &amp; asset class, and practice risk-free virtual trading with auto-captured Fundamental &amp; Technical indicators (Buy / Sell / Stop-Loss).
          </p>
        </div>

        <div className="flex rounded-2xl bg-stone-100 p-1 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTab === 'tracker' ? 'bg-emerald-800 text-white shadow-soft' : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            <Users className="inline h-3.5 w-3.5 mr-1.5" />
            All-Bank Family Tracker
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('paper-trading')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTab === 'paper-trading' ? 'bg-emerald-800 text-white shadow-soft' : 'text-ink-600 hover:text-ink-900'
            }`}
          >
            <BarChart3 className="inline h-3.5 w-3.5 mr-1.5" />
            Paper Trading (Virtual ₹)
          </button>
        </div>
      </div>

      {activeTab === 'tracker' ? (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-stone-50 p-4 border border-ink-100">
              <p className="text-xs font-semibold text-ink-500">Total Family Invested</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-ink-950">
                ₹{totals.totalInvested.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50/70 p-4 border border-emerald-200">
              <p className="text-xs font-semibold text-emerald-800">Current Portfolio Value</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-emerald-950">
                ₹{totals.totalCurrent.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200">
              <p className="text-xs font-semibold text-amber-900">Overall Net Gain</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-emerald-700 flex items-center gap-1.5">
                <TrendingUp className="h-5 w-5" />
                +₹{totals.gain.toLocaleString('en-IN')} ({totals.gainPct}%)
              </p>
            </div>
          </div>

          {/* Add New Investment */}
          <form onSubmit={handleAddInvestment} className="grid gap-3 sm:grid-cols-5 items-end rounded-2xl bg-stone-50 p-4 border border-ink-100">
            <div>
              <label className="block text-[11px] font-bold text-ink-700 mb-1">Family Member</label>
              <select value={member} onChange={(e) => setMember(e.target.value)} className="input w-full text-xs">
                <option>Self (Primary)</option>
                <option>Spouse</option>
                <option>Parents</option>
                <option>Child / Dependent</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-ink-700 mb-1">Bank / Platform</label>
              <input
                type="text"
                placeholder="e.g. HDFC, SBI, Zerodha"
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="input w-full text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-ink-700 mb-1">Asset Form</label>
              <select value={assetType} onChange={(e) => setAssetType(e.target.value as FamilyInvestment['assetType'])} className="input w-full text-xs">
                <option>FD / RD</option>
                <option>Mutual Funds</option>
                <option>Equity / Stocks</option>
                <option>Gold / SGB</option>
                <option>PPF / NPS</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-ink-700 mb-1">Invested (₹)</label>
              <input
                type="number"
                placeholder="50000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input w-full text-xs"
              />
            </div>
            <button type="submit" className="btn-primary h-10 text-xs font-bold">
              <Plus className="h-4 w-4" /> Add Entry
            </button>
          </form>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-ink-100">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-ink-600 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Bank / Platform</th>
                  <th className="px-4 py-3">Asset Form</th>
                  <th className="px-4 py-3 text-right">Invested</th>
                  <th className="px-4 py-3 text-right">Current Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {investments.map((inv) => (
                  <tr key={inv.id} className="hover:bg-stone-50/60">
                    <td className="px-4 py-3 font-bold text-ink-900">{inv.member}</td>
                    <td className="px-4 py-3 text-ink-700">{inv.bankOrPlatform}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                        {inv.assetType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono">₹{inv.invested.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-emerald-800">₹{inv.currentValue.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Virtual Wallet & Expert Attribution */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-emerald-950 to-[#0c3622] p-5 text-white">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-gold-300">
                <PlayCircle className="h-4 w-4" />
                <span>Technical &amp; Fundamental Learning · Inspired by Mr. Anshul Jain</span>
              </div>
              <p className="text-xs text-emerald-100/90">
                Practice Swing &amp; Long-Term setups with virtual money. Observe auto-captured EMA, RSI, Volume, Buy Zones, Targets &amp; Stop-Loss before risking real capital.
              </p>
            </div>
            <div className="flex gap-4 shrink-0 text-right">
              <div>
                <p className="text-[10px] uppercase text-emerald-200">Virtual Cash</p>
                <p className="font-display text-lg font-extrabold text-white">₹{virtualCash.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-emerald-200">Virtual P&amp;L</p>
                <p className={`font-display text-lg font-extrabold ${paperSummary.totalPnl >= 0 ? 'text-gold-300' : 'text-red-300'}`}>
                  {paperSummary.totalPnl >= 0 ? '+' : ''}₹{paperSummary.totalPnl.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          {/* Paper Trading Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {paperTrades.map((trade) => {
              const pnl = (trade.currentPrice - trade.entryPrice) * trade.qty;
              return (
                <div key={trade.id} className="rounded-2xl border border-ink-100 bg-stone-50/60 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-base font-extrabold text-ink-950">{trade.symbol}</h4>
                      <span className="text-[10px] font-bold uppercase text-ink-500">{trade.style} · Qty {trade.qty}</span>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-extrabold text-emerald-900">
                      {trade.signal}
                    </span>
                  </div>

                  <p className="text-[11px] text-ink-600 bg-white rounded-xl p-2.5 border border-ink-100">
                    <BookOpen className="inline h-3.5 w-3.5 text-emerald-700 mr-1" />
                    {trade.indicators}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="rounded-lg bg-white p-2 border border-ink-100">
                      <p className="text-ink-400">CMP</p>
                      <p className="font-bold text-ink-900">₹{trade.currentPrice}</p>
                    </div>
                    <div className="rounded-lg bg-red-50 p-2 border border-red-100">
                      <p className="text-red-600 flex items-center justify-center gap-0.5"><AlertTriangle className="h-3 w-3" /> SL</p>
                      <p className="font-bold text-red-800">₹{trade.stopLoss}</p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-2 border border-emerald-100">
                      <p className="text-emerald-700 flex items-center justify-center gap-0.5"><Target className="h-3 w-3" /> Target</p>
                      <p className="font-bold text-emerald-900">₹{trade.target}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className={`text-xs font-extrabold ${pnl >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      P&amp;L: {pnl >= 0 ? '+' : ''}₹{pnl.toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleVirtualBuy(trade)}
                      className="rounded-full bg-emerald-800 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-900 transition-colors"
                    >
                      + Paper Buy (5 Qty)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-ink-500 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
            Educational Paper Trading Simulator for JVLSD customers—no real money is debited during virtual practice.
          </p>
        </div>
      )}
    </section>
  );
}
