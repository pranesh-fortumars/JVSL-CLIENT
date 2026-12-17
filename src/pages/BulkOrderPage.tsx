import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Package,
  Scale,
  Scissors,
  Truck,
  UserCheck,
  Users,
} from 'lucide-react';
import { db } from '@/lib/firebase';

const BULK_CATEGORIES = [
  'Neighbourhood Cart',
  'PG / Hostel',
  'Food Stall',
  'Tiffin Service',
  'Small Dhabha',
  'Restaurant',
] as const;

export function BulkOrderPage() {
  const [category, setCategory] = useState<string>('Tiffin Service');
  const [businessName, setBusinessName] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerMobile, setOwnerMobile] = useState('');
  const [orderingPersonName, setOrderingPersonName] = useState('');
  const [orderingPersonMobile, setOrderingPersonMobile] = useState('');
  const [verifierName, setVerifierName] = useState('');
  const [verifierMobile, setVerifierMobile] = useState('');
  const [verifierConfirmed, setVerifierConfirmed] = useState(false);
  const [assignedDeliveryPerson, setAssignedDeliveryPerson] = useState('');
  const [collectedByStaff, setCollectedByStaff] = useState('');
  const [freshWeightKg, setFreshWeightKg] = useState(25);
  const [cutWeightKg, setCutWeightKg] = useState(10);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Constant MRP for all customers; separate bulk pricing by overall total weight (Fresh vs Cut)
  const freshRatePerKg = freshWeightKg >= 50 ? 34 : freshWeightKg >= 20 ? 37 : 40;
  const cutRatePerKg = cutWeightKg >= 30 ? 48 : cutWeightKg >= 10 ? 52 : 56;
  const estimatedTotal = freshWeightKg * freshRatePerKg + cutWeightKg * cutRatePerKg;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!businessName.trim() || !ownerName.trim() || !ownerMobile.trim() || !verifierName.trim() || !verifierMobile.trim()) {
      setError('Please fill Business Name, Owner details, and Delivery & Quality Verifying Person details.');
      return;
    }
    if (!verifierConfirmed) {
      setError('Please confirm that the Delivery & Quality Verifying Person is authorized to accept deliveries.');
      return;
    }
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'bulk_customers'), {
        category,
        business_name: businessName.trim().toUpperCase(),
        address: address.trim().toUpperCase(),
        pincode: pincode.trim(),
        owner_name: ownerName.trim().toUpperCase(),
        owner_mobile: ownerMobile.trim(),
        ordering_person_name: orderingPersonName.trim().toUpperCase(),
        ordering_person_mobile: orderingPersonMobile.trim(),
        verifier_name: verifierName.trim().toUpperCase(),
        verifier_mobile: verifierMobile.trim(),
        verifier_confirmed: verifierConfirmed,
        assigned_delivery_person: assignedDeliveryPerson.trim(),
        collected_by_staff: collectedByStaff.trim(),
        fresh_weight_kg: freshWeightKg,
        cut_weight_kg: cutWeightKg,
        fresh_rate_per_kg: freshRatePerKg,
        cut_rate_per_kg: cutRatePerKg,
        estimated_daily_total: estimatedTotal,
        notes: notes.trim(),
        status: 'registered',
        created_at: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Could not save bulk registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2] py-8 sm:py-12">
      <div className="container-page space-y-6">
        {/* Header */}
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-[#EAF5E9] via-[#D7EED6] to-[#C2E6C0] p-6 sm:p-8 text-[#064E35] shadow-soft">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#064E35] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
            <Building2 className="h-3.5 w-3.5" /> HO / Field Staff Bulk Onboarding
          </span>
          <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold">
            Bulk Purchase &amp; External Customer Registration
          </h1>
          <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#173D30] leading-relaxed">
            For Neighbourhood Carts, PGs, Food Stalls, Tiffin Services, Small Dhabhas &amp; Restaurants. MRP remains constant for all customers; bulk rates apply by overall total weight in Fresh &amp; Cut categories.
          </p>
        </div>

        {/* Weight-Based Bulk Pricing Estimator (Fresh vs Cut) */}
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                <Scale className="h-4 w-4 text-emerald-700" /> Fresh Category Total Weight
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-[#064E35]">
                ₹{freshRatePerKg}/kg avg
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={freshWeightKg}
              onChange={(e) => setFreshWeightKg(Number(e.target.value))}
              className="w-full accent-[#064E35]"
            />
            <div className="flex justify-between text-xs font-bold text-ink-700">
              <span>{freshWeightKg} kg / day</span>
              <span>Subtotal: ₹{(freshWeightKg * freshRatePerKg).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-white p-5 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                <Scissors className="h-4 w-4 text-amber-700" /> Cut &amp; Prepped Category Total Weight
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-900">
                ₹{cutRatePerKg}/kg avg
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={cutWeightKg}
              onChange={(e) => setCutWeightKg(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
            <div className="flex justify-between text-xs font-bold text-ink-700">
              <span>{cutWeightKg} kg / day</span>
              <span>Subtotal: ₹{(cutWeightKg * cutRatePerKg).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="rounded-3xl border border-emerald-300 bg-emerald-50 p-8 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
            <h2 className="font-display text-xl font-extrabold text-[#064E35]">
              Bulk Customer Registered Successfully
            </h2>
            <p className="text-xs sm:text-sm text-emerald-900">
              {businessName} ({category}) has been saved to Firestore and linked to delivery partner {assignedDeliveryPerson || 'TBD'}.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-xl bg-[#064E35] px-5 py-2.5 text-xs font-bold text-white"
            >
              Register Another Bulk Customer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8 shadow-soft space-y-6">
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {/* Category Pills */}
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35] mb-2">
                External Customer Category *
              </p>
              <div className="flex flex-wrap gap-2">
                {BULK_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                      category === cat
                        ? 'bg-[#064E35] text-white border-[#064E35]'
                        : 'bg-white text-ink-700 border-ink-200 hover:border-emerald-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Demographic & Address */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label text-xs">Business / Establishment Name *</label>
                <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="input w-full text-xs" placeholder="e.g. SHREEJI TIFFIN SERVICE" />
              </div>
              <div>
                <label className="label text-xs">Address / Landmark *</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="input w-full text-xs" placeholder="Memnagar / Gurukul" />
              </div>
              <div>
                <label className="label text-xs">PIN Code</label>
                <input type="text" maxLength={6} value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))} className="input w-full text-xs" placeholder="380052" />
              </div>
            </div>

            {/* Owner & Key Ordering Person */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-stone-50/70 p-4 border border-ink-100 space-y-3">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#064E35]">
                  <Users className="h-4 w-4" /> Owner Details *
                </p>
                <input type="text" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="input w-full text-xs" placeholder="Owner Full Name" />
                <input type="tel" value={ownerMobile} onChange={(e) => setOwnerMobile(e.target.value)} className="input w-full text-xs" placeholder="Owner Mobile Number" />
              </div>

              <div className="rounded-2xl bg-stone-50/70 p-4 border border-ink-100 space-y-3">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#064E35]">
                  <Package className="h-4 w-4" /> Key Ordering Person
                </p>
                <input type="text" value={orderingPersonName} onChange={(e) => setOrderingPersonName(e.target.value)} className="input w-full text-xs" placeholder="Key Ordering Person Name" />
                <input type="tel" value={orderingPersonMobile} onChange={(e) => setOrderingPersonMobile(e.target.value)} className="input w-full text-xs" placeholder="Ordering Person Mobile" />
              </div>
            </div>

            {/* Delivery & Quality Verifying Person + JVLSD Delivery Partner */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50/50 p-4 border border-emerald-200 space-y-3">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#064E35]">
                  <UserCheck className="h-4 w-4" /> Delivery &amp; Quality Verifying Person *
                </p>
                <input type="text" value={verifierName} onChange={(e) => setVerifierName(e.target.value)} className="input w-full text-xs" placeholder="Verifying Person Name" />
                <input type="tel" value={verifierMobile} onChange={(e) => setVerifierMobile(e.target.value)} className="input w-full text-xs" placeholder="Verifying Person Mobile" />
                <label className="flex items-center gap-2 text-xs font-semibold text-ink-800 cursor-pointer">
                  <input type="checkbox" checked={verifierConfirmed} onChange={(e) => setVerifierConfirmed(e.target.checked)} className="h-4 w-4 rounded text-[#064E35]" />
                  Confirmed: Authorized to verify quality &amp; accept daily delivery
                </label>
              </div>

              <div className="rounded-2xl bg-stone-50/70 p-4 border border-ink-100 space-y-3">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#064E35]">
                  <Truck className="h-4 w-4" /> JVLSD Delivery &amp; HO Field Staff
                </p>
                <input type="text" value={assignedDeliveryPerson} onChange={(e) => setAssignedDeliveryPerson(e.target.value)} className="input w-full text-xs" placeholder="Connected JVLSD Delivery Person" />
                <input type="text" value={collectedByStaff} onChange={(e) => setCollectedByStaff(e.target.value)} className="input w-full text-xs" placeholder="Info Collected By (Local / HO Staff Name)" />
              </div>
            </div>

            <div>
              <label className="label text-xs">Daily Requirement &amp; Cut Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="input w-full text-xs" placeholder="e.g. Daily 6:30 AM drop, 15kg onion, 10kg chopped cabbage..." />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-100 pt-4">
              <div className="text-xs font-bold text-[#064E35]">
                Estimated Daily Total: <span className="text-base font-extrabold">₹{estimatedTotal.toLocaleString('en-IN')}</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#064E35] px-6 py-3 text-xs font-extrabold text-white shadow-md hover:bg-emerald-900 disabled:opacity-60"
              >
                <ClipboardCheck className="h-4 w-4" />
                {submitting ? 'Saving Registration...' : 'Save Bulk Customer Registration'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
