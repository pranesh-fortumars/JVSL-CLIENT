import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Plus, RefreshCw, Save, Search, Trash2 } from 'lucide-react';
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  getProductPriceForPin,
  updateProductPrice,
  updateProductZonePrice,
  type Product,
} from '@/lib/firestoreService';

const AHMEDABAD_ZONES = [
  { pin: 'default', label: 'Default (All PINs)' },
  { pin: '380009', label: '380009 · Navrangpura' },
  { pin: '380015', label: '380015 · Satellite' },
  { pin: '380054', label: '380054 · Bodakdev' },
  { pin: '380058', label: '380058 · Bopal' },
  { pin: '380008', label: '380008 · Maninagar' },
];

export function DailyPriceEditorPanel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});
  const [competitorPrices, setCompetitorPrices] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | 'vegetable' | 'fruit' | 'milk'>('all');
  const [selectedPin, setSelectedPin] = useState<string>('default');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<'vegetable' | 'fruit' | 'milk'>('vegetable');
  const [newUnit, setNewUnit] = useState('kg');
  const [newPrice, setNewPrice] = useState('40');
  const [newImage, setNewImage] = useState('');
  const [newMinQty, setNewMinQty] = useState('');
  const [newAvailableToday, setNewAvailableToday] = useState(true);
  const [adding, setAdding] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const syncDraftsForPin = (list: Product[], pin: string) => {
    const next: Record<string, string> = {};
    for (const p of list) {
      next[p.id] = String(pin === 'default' ? p.price ?? 0 : getProductPriceForPin(p, pin));
    }
    setDraftPrices(next);
  };

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data);
      syncDraftsForPin(data, selectedPin);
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
      if (selectedPin === 'default') {
        await updateProductPrice(product.id, nextPrice);
        setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, price: nextPrice } : p)));
      } else {
        await updateProductZonePrice(product.id, selectedPin, nextPrice);
        setProducts((prev) =>
          prev.map((p) =>
            p.id === product.id
              ? { ...p, zone_prices: { ...(p.zone_prices ?? {}), [selectedPin]: nextPrice } }
              : p
          )
        );
      }
      setSavedId(product.id);
      setTimeout(() => setSavedId((cur) => (cur === product.id ? null : cur)), 2000);
    } finally {
      setSavingId(null);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    try {
      const created = await addProduct({
        name: newName.trim(),
        category: newCat,
        unit: newUnit.trim() || 'kg',
        price: Number(newPrice) || 0,
        image_url: newImage.trim() || null,
        available_today: newAvailableToday,
        min_order_qty: newMinQty ? Number(newMinQty) : undefined,
        display_order: products.length + 1,
      });
      setProducts((prev) => [...prev, created]);
      setDraftPrices((prev) => ({ ...prev, [created.id]: String(created.price ?? 0) }));
      setNewName('');
      setNewImage('');
      setShowAdd(false);
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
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

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedPin}
            onChange={(e) => {
              const pin = e.target.value;
              setSelectedPin(pin);
              syncDraftsForPin(products, pin);
            }}
            className="input text-xs font-semibold"
            aria-label="Select Ahmedabad Zone PIN"
          >
            {AHMEDABAD_ZONES.map((z) => (
              <option key={z.pin} value={z.pin}>
                {z.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-800"
          >
            <Plus className="h-3.5 w-3.5" /> Add Product
          </button>
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reload Catalogue
          </button>
        </div>

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}
      </div>

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}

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

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}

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

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}
      </div>

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-500">
          <Loader2 className="h-5 w-5 animate-spin text-brand-700" />
          <span className="ml-2 text-sm">Loading catalogue...</span>
        </div>

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}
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
                      <div className="inline-flex items-center gap-1.5">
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
                        <button
                          type="button"
                          onClick={() => void handleDeleteProduct(p.id)}
                          title="Remove product"
                          className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      {showAdd && (
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 grid gap-3 sm:grid-cols-6 items-end">
          <div className="sm:col-span-2">
            <label className="label text-[11px]">Product Name *</label>
            <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="input w-full text-xs" placeholder="e.g. Organic Methi" />
          </div>
          <div>
            <label className="label text-[11px]">Category</label>
            <select value={newCat} onChange={(e) => setNewCat(e.target.value as 'vegetable' | 'fruit' | 'milk')} className="input w-full text-xs">
              <option value="vegetable">Vegetable</option>
              <option value="fruit">Fruit</option>
              <option value="milk">Milk &amp; Dairy</option>
            </select>
          </div>
          <div>
            <label className="label text-[11px]">Unit</label>
            <input type="text" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="input w-full text-xs" placeholder="kg / bunch / 500ml" />
          </div>
          <div>
            <label className="label text-[11px]">Price (₹)</label>
            <input type="number" min={0} value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="input w-full text-xs" />
          </div>
          <div className="sm:col-span-3">
            <label className="label text-[11px]">Product Image URL or Upload</label>
            <div className="flex items-center gap-2">
              <input type="url" value={newImage} onChange={(e) => setNewImage(e.target.value)} className="input flex-1 text-xs" placeholder="https://... or upload ->" />
              <label className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-3 py-2 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50">
                Upload
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
          <div>
            <label className="label text-[11px]">Min Order Qty</label>
            <input type="number" min={0} value={newMinQty} onChange={(e) => setNewMinQty(e.target.value)} className="input w-full text-xs" placeholder="Optional" />
          </div>
          <div className="flex items-center gap-2 pb-2">
            <input id="new-avail-today" type="checkbox" checked={newAvailableToday} onChange={(e) => setNewAvailableToday(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
            <label htmlFor="new-avail-today" className="text-xs font-bold text-ink-800 cursor-pointer">Available Today</label>
          </div>
          <div>
            <button type="submit" disabled={adding} className="btn-primary w-full py-2 text-xs">
              {adding ? 'Adding...' : 'Save Item'}
            </button>
          </div>
        </form>
      )}
      )}
    </div>
  );
}
