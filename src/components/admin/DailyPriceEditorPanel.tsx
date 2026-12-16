import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, RefreshCw, Save, Search } from 'lucide-react';
import { fetchProducts, updateProductPrice, type Product } from '@/lib/firestoreService';

export function DailyPriceEditorPanel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});
  const [competitorPrices, setCompetitorPrices] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | 'vegetable' | 'fruit' | 'milk'>('all');

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data);
      const initial: Record<string, string> = {};
      for (const p of data) {
        initial[p.id] = String(p.price ?? 0);
      }
      setDraftPrices(initial);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, category, search]);

  const handleSave = async (product: Product) => {
    const nextPrice = Number(draftPrices[product.id]);
    if (!Number.isFinite(nextPrice) || nextPrice < 0) return;
    setSavingId(product.id);
    try {
      await updateProductPrice(product.id, nextPrice);
      setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, price: nextPrice } : p)));
      setSavedId(product.id);
      setTimeout(() => setSavedId((cur) => (cur === product.id ? null : cur)), 2000);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
        <div>
          <h2 className="font-display text-xl font-bold text-ink-950">
            Phase 1: Morning Daily Price Sheet (1–5 Ahmedabad PIN Codes)
          </h2>
          <p className="mt-1 text-xs text-ink-600">
            Update daily staple prices against Rozmo / SastaDekho benchmarks and push live to Firestore in one click.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Reload Catalogue
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'vegetable', label: 'Vegetables' },
              { id: 'fruit', label: 'Fruits' },
              { id: 'milk', label: 'Milk & Dairy' },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all ${
                category === c.id
                  ? 'bg-brand-700 text-white border-brand-700'
                  : 'bg-white text-ink-700 border-ink-200 hover:bg-ink-50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product..."
            className="input w-full pl-9 text-xs"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-500">
          <Loader2 className="h-5 w-5 animate-spin text-brand-700" />
          <span className="ml-2 text-sm">Loading catalogue...</span>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-soft">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ink-100 bg-ink-50/70 text-[11px] font-bold uppercase tracking-wider text-ink-600">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Unit</th>
                <th className="px-4 py-3">Competitor Ref (₹)</th>
                <th className="px-4 py-3">JVLSD Price (₹)</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {filtered.map((p) => {
                const draft = draftPrices[p.id] ?? String(p.price ?? 0);
                const changed = Number(draft) !== Number(p.price ?? 0);
                const isSaving = savingId === p.id;
                const isSaved = savedId === p.id;
                return (
                  <tr key={p.id} className="hover:bg-ink-50/40">
                    <td className="px-4 py-3 font-semibold text-ink-900">{p.name}</td>
                    <td className="px-4 py-3 text-ink-500">{p.unit}</td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        placeholder="e.g. 45"
                        value={competitorPrices[p.id] ?? ''}
                        onChange={(e) => setCompetitorPrices((prev) => ({ ...prev, [p.id]: e.target.value }))}
                        className="w-24 rounded-lg border border-ink-200 px-2.5 py-1 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        value={draft}
                        onChange={(e) => setDraftPrices((prev) => ({ ...prev, [p.id]: e.target.value }))}
                        className="w-24 rounded-lg border border-ink-200 px-2.5 py-1 font-mono text-xs font-bold text-ink-900"
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={isSaving || !changed}
                        onClick={() => void handleSave(p)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                          isSaved
                            ? 'bg-emerald-100 text-emerald-800'
                            : changed
                            ? 'bg-brand-700 text-white hover:bg-brand-800'
                            : 'bg-ink-100 text-ink-400 cursor-not-allowed'
                        }`}
                      >
                        {isSaving ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : isSaved ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Save className="h-3.5 w-3.5" />
                        )}
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
