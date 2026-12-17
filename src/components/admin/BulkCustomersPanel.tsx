import { useEffect, useState } from 'react';
import { collection, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';
import { Building2, CheckCircle2, Loader2, RefreshCw, Truck, UserCheck } from 'lucide-react';
import { db } from '@/lib/firebase';

interface BulkCustomer {
  id: string;
  category: string;
  business_name: string;
  address: string;
  pincode: string;
  owner_name: string;
  owner_mobile: string;
  ordering_person_name?: string;
  ordering_person_mobile?: string;
  verifier_name: string;
  verifier_mobile: string;
  verifier_confirmed: boolean;
  assigned_delivery_person?: string;
  collected_by_staff?: string;
  fresh_weight_kg: number;
  cut_weight_kg: number;
  estimated_daily_total: number;
  status: string;
}

export function BulkCustomersPanel() {
  const [items, setItems] = useState<BulkCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState<string>('All');

  const load = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'bulk_customers'), orderBy('created_at', 'desc'));
      const snap = await getDocs(q);
      setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BulkCustomer, 'id'>) })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const toggleStatus = async (item: BulkCustomer) => {
    const next = item.status === 'active' ? 'paused' : 'active';
    await updateDoc(doc(db, 'bulk_customers', item.id), { status: next });
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, status: next } : x)));
  };

  const filtered = filterCat === 'All' ? items : items.filter((i) => i.category === filterCat);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink-950">
            <Building2 className="h-5 w-5 text-brand-700" /> Bulk Customers &amp; External Establishments
          </h2>
          <p className="mt-1 text-xs text-ink-600">
            Neighbourhood Carts, PGs, Food Stalls, Tiffins, Small Dhabhas &amp; Restaurants registered by HO / field staff.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['All', 'Neighbourhood Cart', 'PG / Hostel', 'Food Stall', 'Tiffin Service', 'Small Dhabha', 'Restaurant'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilterCat(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border ${
              filterCat === c ? 'bg-brand-700 text-white border-brand-700' : 'bg-white text-ink-700 border-ink-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-500">
          <Loader2 className="h-5 w-5 animate-spin text-brand-700" />
          <span className="ml-2 text-sm">Loading bulk customers...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-ink-100 bg-white p-8 text-center text-sm text-ink-500">
          No bulk customers found. Register one at <span className="font-mono font-bold">/bulk</span>.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-ink-950">{item.business_name}</h3>
                  <p className="text-xs text-ink-500">{item.address} {item.pincode ? `· ${item.pincode}` : ''}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleStatus(item)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    item.status === 'active'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.status === 'active' ? 'Active' : item.status}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-stone-50/80 p-3 rounded-xl border border-ink-100">
                <div>
                  <span className="text-ink-400">Owner:</span>{' '}
                  <span className="font-bold text-ink-900">{item.owner_name}</span> ({item.owner_mobile})
                </div>
                <div>
                  <span className="text-ink-400">Verifier:</span>{' '}
                  <span className="font-bold text-ink-900">{item.verifier_name}</span> ({item.verifier_mobile})
                  {item.verifier_confirmed && <UserCheck className="inline ml-1 h-3.5 w-3.5 text-emerald-600" />}
                </div>
                <div>
                  <span className="text-ink-400">Delivery Partner:</span>{' '}
                  <span className="font-semibold text-ink-800"><Truck className="inline h-3 w-3 mr-0.5" />{item.assigned_delivery_person || 'Unassigned'}</span>
                </div>
                <div>
                  <span className="text-ink-400">Staff:</span>{' '}
                  <span className="font-semibold text-ink-800">{item.collected_by_staff || 'HO'}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-semibold text-ink-700">
                  Fresh: <strong>{item.fresh_weight_kg} kg</strong> · Cut: <strong>{item.cut_weight_kg} kg</strong>
                </span>
                <span className="inline-flex items-center gap-1 font-extrabold text-[#064E35]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> ₹{Number(item.estimated_daily_total || 0).toLocaleString('en-IN')}/day
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
