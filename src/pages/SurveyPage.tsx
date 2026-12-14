import { useEffect, useMemo, useState } from 'react';
import {
  Leaf,
  Apple,
  Milk,
  CheckCircle2,
  AlertCircle,
  Send,
  Minus,
  Plus,
  Truck,
  CalendarClock,
  Loader2,
  HeartPulse,
  AlertTriangle,
  Info,
  Users,
  Compass,
  ArrowRight,
  ClipboardList,
} from 'lucide-react';
import {
  fetchProducts,
  submitSurvey,
  type Product,
  type SelectionItem
} from '@/lib/firestoreService';
import { SEASONAL_CATALOGUE, type Season, type SeasonalProduce } from '@/data/seasonalProduce';
import { navigate, PATHS } from '@/lib/router';

type Freq = SelectionItem['frequency'];
const FREQS: { value: Freq; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'one-time', label: 'One-time' },
];

type CustomerInfo = {
  customer_name: string;
  mobile: string;
  address_line: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  digipin: string;
  family_members: string;
  delivery_preference: string;
  no_disturbance_time: string;
  cut_veg_option: string;
  recipe_pack_option: string;
  notes: string;
};

const EMPTY: CustomerInfo = {
  customer_name: '',
  mobile: '',
  address_line: '',
  city: 'AHMEDABAD',
  state: 'GUJARAT',
  country: 'INDIA',
  postal_code: '',
  digipin: '',
  family_members: '1',
  delivery_preference: 'Morning (8–9 AM)',
  no_disturbance_time: 'None',
  cut_veg_option: 'No preference',
  recipe_pack_option: 'No preference',
  notes: '',
};

export function SurveyPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [info, setInfo] = useState<CustomerInfo>(EMPTY);
  const [selections, setSelections] = useState<Record<string, { quantity: string; frequency: Freq }>>({});
  const [selectedSeason, setSelectedSeason] = useState<Season | 'all'>('all');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);

  // Additive 12-Section Survey State (all optional)
  const [householdProfile, setHouseholdProfile] = useState({ adults: 2, children: 0, teens: 0, elders: 0 });
  const [lifestyles, setLifestyles] = useState<string[]>(['Vegetarian']);
  const [specialDiets, setSpecialDiets] = useState<string[]>([]);
  const [dietOtherText, setDietOtherText] = useState('');
  const [kitchenChallenges, setKitchenChallenges] = useState<string[]>([]);
  const [challengeOtherText, setChallengeOtherText] = useState('');
  const [recipeInterests, setRecipeInterests] = useState<string[]>([]);
  const [packSizePref, setPackSizePref] = useState('500g');
  const [servingSizePref, setServingSizePref] = useState('Regular');
  const [morningSlotPref, setMorningSlotPref] = useState('7:00 AM – 8:00 AM');
  const [doorstepDropPref, setDoorstepDropPref] = useState('Silent bag drop – No bell');
  const [subscriptionPref, setSubscriptionPref] = useState('One-time orders');
  const [monthlyBudget, setMonthlyBudget] = useState<number>(5000);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await fetchProducts();
        if (!active) return;
        setProducts(data);
      } catch (e) {
        console.error(e);
        setLoadError('We could not load the product list. Please refresh the page.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const grouped = useMemo(() => {
    const list = selectedSeason === 'all'
      ? products
      : products.filter((p) => {
          const match = SEASONAL_CATALOGUE.find(
            (sp) => sp.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0]) ||
                    p.name.toLowerCase().includes(sp.name.toLowerCase().split(' ')[0])
          );
          return match ? match.season === selectedSeason : selectedSeason === 'all_year';
        });

    return {
      vegetable: list.filter((p) => p.category === 'vegetable'),
      fruit: list.filter((p) => p.category === 'fruit'),
      milk: list.filter((p) => p.category === 'milk'),
    };
  }, [products, selectedSeason]);

  const selectedCount = Object.values(selections).filter((s) => Number(s.quantity) > 0).length;

  const setQty = (id: string, qty: string) => {
    setSelections((s) => ({
      ...s,
      [id]: { quantity: qty, frequency: s[id]?.frequency ?? 'weekly' },
    }));
  };
  const setFreq = (id: string, frequency: Freq) => {
    setSelections((s) => ({
      ...s,
      [id]: { quantity: s[id]?.quantity ?? '', frequency },
    }));
  };
  const stepQty = (id: string, delta: number) => {
    const current = Number(selections[id]?.quantity || 0);
    const next = Math.max(0, Math.round((current + delta) * 100) / 100);
    setQty(id, next === 0 ? '' : String(next));
  };

  const updateInfo = (field: keyof CustomerInfo, value: string) => {
    const sanitized =
      field === 'delivery_preference' ||
      field === 'no_disturbance_time' ||
      field === 'cut_veg_option' ||
      field === 'recipe_pack_option' ||
      field === 'notes'
        ? value
        : value.toUpperCase();
    setInfo((f) => ({ ...f, [field]: sanitized }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!info.customer_name.trim()) e.customer_name = 'Please enter your name in capital letters.';
    if (!info.mobile.trim()) e.mobile = 'Please enter your mobile number.';
    else if (!/^[6-9]\d{9}$/.test(info.mobile.trim().replace(/\D/g, ''))) {
      e.mobile = 'Mobile number must be 10 digits (India).';
    }
    if (!info.address_line.trim()) e.address_line = 'Please enter your house/society address.';
    if (!info.postal_code.trim()) e.postal_code = 'Enter 6-digit PIN code.';
    const fam = Number(info.family_members);
    if (!info.family_members || isNaN(fam) || fam < 1) e.family_members = 'Enter at least 1 family member.';
    if (selectedCount === 0) e.selections = 'Select at least one product with a quantity.';
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const firstErr = document.querySelector('[aria-invalid="true"], [data-error="true"]');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const items: SelectionItem[] = products
      .filter((p) => Number(selections[p.id]?.quantity || 0) > 0)
      .map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        unit: p.unit,
        quantity: Number(selections[p.id].quantity),
        frequency: selections[p.id].frequency,
      }));

    const fullStructuredAddress = `${info.address_line.trim()}, ${info.city.trim()}, ${info.state.trim()}, ${info.country.trim()} - PIN: ${info.postal_code.trim()}${info.digipin.trim() ? ` [DIGIPIN: ${info.digipin.trim()}]` : ''}`;

    setSubmitting(true);
    setStatus('idle');
    try {
      await submitSurvey({
        customer_name: info.customer_name.trim(),
        mobile: info.mobile.trim(),
        address: fullStructuredAddress,
        pincode: info.postal_code.trim() || undefined,
        digipin: info.digipin.trim() || undefined,
        family_members: Number(info.family_members),
        delivery_preference: info.delivery_preference,
        no_disturbance_time: info.no_disturbance_time !== 'None' ? info.no_disturbance_time : undefined,
        cut_veg_preference: info.cut_veg_option !== 'No preference' ? info.cut_veg_option : undefined,
        recipe_pack_preference: info.recipe_pack_option !== 'No preference' ? info.recipe_pack_option : undefined,
        selections: items,
        notes: info.notes.trim() || undefined,
        household_profile: householdProfile,
        dietary_preferences: {
          lifestyles,
          special_diets: specialDiets,
          other_text: dietOtherText.trim() || undefined,
        },
        kitchen_challenges: {
          challenges: kitchenChallenges,
          other_text: challengeOtherText.trim() || undefined,
        },
        recipe_interests: recipeInterests,
        pack_preferences: { pack_size: packSizePref, serving_size: servingSizePref },
        delivery_preferences: { morning_slot: morningSlotPref, doorstep_drop: doorstepDropPref },
        subscription_preference: subscriptionPref,
        monthly_kitchen_budget: monthlyBudget,
      });
      setStatus('success');
      setInfo(EMPTY);
      setSelections({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-4">
      {/* Header / Survey Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0c2e1f] via-[#123d29] to-[#071d13] text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl pointer-events-none" aria-hidden />
        <div className="absolute left-1/3 -bottom-24 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" aria-hidden />
        <div className="container-page py-12 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300 backdrop-blur-md">
            <ClipboardList className="h-3.5 w-3.5" /> Household Procurement Survey · JVLSD-FD
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
            Help Us Plan Your Family's Fresh Kitchen Requirements.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-50/95 font-medium">
            Fill in your household's daily, weekly, or monthly vegetables, fruits, and pure milk preferences. We use your inputs to plan direct farm procurement—guaranteeing genuine morning freshness with zero food waste.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-medium text-white shadow-soft backdrop-blur-sm">
              <CalendarClock className="h-4 w-4 text-gold-300" /> Plan advance demand
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-medium text-white shadow-soft backdrop-blur-sm">
              <Truck className="h-4 w-4 text-gold-300" /> Scheduled morning delivery
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-medium text-white shadow-soft backdrop-blur-sm">
              <Leaf className="h-4 w-4 text-gold-300" /> Trust, quality &amp; fair price
            </span>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-page">
          {status === 'success' && (
            <div role="status" className="mb-8 flex items-start gap-3 rounded-2xl bg-brand-50 p-5 text-brand-800 animate-fade-up">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold">Thank you — your household fresh requirements survey has been submitted.</p>
                <p className="mt-1 text-sm text-brand-700">
                  Our team will review your household preferences and contact you to establish your regular morning schedule.
                </p>
              </div>
            </div>
          )}
          {status === 'error' && (
            <div role="alert" className="mb-8 flex items-start gap-3 rounded-2xl bg-red-50 p-5 text-red-700">
              <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" />
              <p className="text-sm">
                We could not submit your survey just now. Please try again in a moment.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex items-center justify-center py-24 text-ink-500">
              <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
              <span className="ml-3">Loading fresh products…</span>
            </div>
          )}

          {loadError && (
            <div className="rounded-2xl bg-red-50 p-6 text-red-700">{loadError}</div>
          )}

          {!loading && !loadError && (
            <form onSubmit={onSubmit} noValidate>
              {/* Customer information */}
              <Section
                step="1"
                title="Your Information & Family Profile"
                desc="Structured address & DIGIPIN capture (saved in capital letters as required for business billing and route planning)."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name (Capital Letters)" required error={errors.customer_name}>
                    <input
                      className="input-field font-medium uppercase tracking-wide"
                      value={info.customer_name}
                      onChange={(e) => updateInfo('customer_name', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.customer_name}
                      autoComplete="name"
                      placeholder="E.G. RAMESH PATEL"
                    />
                  </Field>
                  <Field label="Mobile Number (10 Digits India)" required error={errors.mobile}>
                    <input
                      type="tel"
                      className="input-field"
                      value={info.mobile}
                      onChange={(e) => updateInfo('mobile', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.mobile}
                      autoComplete="tel"
                      placeholder="98250 12345"
                      maxLength={14}
                    />
                  </Field>

                  <Field label="Street / House / Society Address" required error={errors.address_line} className="sm:col-span-2">
                    <input
                      type="text"
                      className="input-field uppercase tracking-wide"
                      value={info.address_line}
                      onChange={(e) => updateInfo('address_line', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.address_line}
                      placeholder="B-402, SHIVAM RESIDENCY, SATELLITE ROAD"
                    />
                  </Field>

                  <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-4">
                    <Field label="City" required>
                      <input
                        type="text"
                        className="input-field uppercase tracking-wide"
                        value={info.city}
                        onChange={(e) => updateInfo('city', e.target.value)}
                      />
                    </Field>
                    <Field label="State" required>
                      <input
                        type="text"
                        className="input-field uppercase tracking-wide"
                        value={info.state}
                        onChange={(e) => updateInfo('state', e.target.value)}
                      />
                    </Field>
                    <Field label="Postal PIN Code" required error={errors.postal_code}>
                      <input
                        type="text"
                        className="input-field font-mono font-bold"
                        value={info.postal_code}
                        onChange={(e) => updateInfo('postal_code', e.target.value)}
                        placeholder="380009"
                        maxLength={6}
                      />
                    </Field>
                    <Field label="GOI DIGIPIN">
                      <input
                        type="text"
                        className="input-field font-mono uppercase tracking-wider"
                        value={info.digipin}
                        onChange={(e) => updateInfo('digipin', e.target.value)}
                        placeholder="e.g. 380-009-4D"
                      />
                    </Field>
                  </div>

                  <Field label="Number of Family Members" required error={errors.family_members}>
                    <input
                      type="number"
                      min={1}
                      max={25}
                      className="input-field"
                      value={info.family_members}
                      onChange={(e) => updateInfo('family_members', e.target.value)}
                    />
                  </Field>

                  {/* Integrated Household Composition (Optional) */}
                  <div className="sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      Household Composition (Optional)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(
                        [
                          { key: 'adults', label: 'Adults' },
                          { key: 'children', label: 'Children (3–12 yrs)' },
                          { key: 'teens', label: 'Teenagers (13–18 yrs)' },
                          { key: 'elders', label: 'Elders (60+ yrs)' },
                        ] as const
                      ).map((grp) => (
                        <div key={grp.key} className="rounded-xl bg-white p-3 border border-ink-100 text-center">
                          <p className="text-[11px] font-bold text-ink-700">{grp.label}</p>
                          <div className="mt-2 flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: Math.max(0, p[grp.key] - 1) }))}
                              className="h-7 w-7 rounded-lg bg-stone-50 border border-ink-200 font-bold text-ink-700"
                            >
                              -
                            </button>
                            <span className="w-6 text-sm font-extrabold text-[#064E35]">{householdProfile[grp.key]}</span>
                            <button
                              type="button"
                              onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: p[grp.key] + 1 }))}
                              className="h-7 w-7 rounded-lg bg-stone-50 border border-ink-200 font-bold text-ink-700"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integrated Kitchen Lifestyle & Food Preferences */}
                  <div className="sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      Kitchen Lifestyle &amp; Food Preferences (Optional)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Vegetarian', 'Jain', 'Vegan', 'Eggetarian', 'Non-Vegetarian', 'Mixed household'].map((opt) => {
                        const active = lifestyles.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setLifestyles((prev) => (active ? prev.filter((x) => x !== opt) : [...prev, opt]))}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                              active ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            {active ? '✓ ' : ''}{opt}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[11px] font-bold text-ink-600 pt-1">Special Food Preferences:</p>
                    <div className="flex flex-wrap gap-2">
                      {['Diabetic-friendly', 'Low salt', 'Low oil', 'High protein', 'Other'].map((sp) => {
                        const active = specialDiets.includes(sp);
                        return (
                          <button
                            key={sp}
                            type="button"
                            onClick={() => setSpecialDiets((prev) => (active ? prev.filter((x) => x !== sp) : [...prev, sp]))}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold border transition-all ${
                              active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            {sp}
                          </button>
                        );
                      })}
                    </div>
                    {specialDiets.includes('Other') && (
                      <input
                        type="text"
                        value={dietOtherText}
                        onChange={(e) => setDietOtherText(e.target.value)}
                        placeholder="Please specify other food preference..."
                        className="input w-full text-xs mt-2"
                      />
                    )}
                  </div>

                  {/* Integrated Key Kitchen Challenges */}
                  <div className="sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      Key Kitchen Challenges (Optional)
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {[
                        'Running out of milk or daily essentials',
                        'Last-minute vegetable shortages',
                        'Not enough time to wash and cut vegetables',
                        'Refrigerator overload and food spoilage',
                        'Difficulty planning grocery purchases',
                        'Unexpected guests',
                        'Elderly meal planning',
                        'Festival and special-occasion planning',
                        'Other',
                      ].map((ch) => {
                        const active = kitchenChallenges.includes(ch);
                        return (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => setKitchenChallenges((prev) => (active ? prev.filter((x) => x !== ch) : [...prev, ch]))}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-semibold border transition-all ${
                              active ? 'bg-[#EAF5E9] text-[#064E35] border-[#064E35]' : 'bg-white text-ink-700 border-ink-100'
                            }`}
                          >
                            {active ? '☑ ' : '☐ '}{ch}
                          </button>
                        );
                      })}
                    </div>
                    {kitchenChallenges.includes('Other') && (
                      <input
                        type="text"
                        value={challengeOtherText}
                        onChange={(e) => setChallengeOtherText(e.target.value)}
                        placeholder="Please specify other kitchen challenge..."
                        className="input w-full text-xs mt-2"
                      />
                    )}
                  </div>

                  {/* Integrated Recipe/Cuisine Interests & Pack/Serving Preference */}
                  <div className="sm:col-span-2 grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2.5">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        Recipe &amp; Cuisine Interests (Optional)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Gujarati', 'Kathiyawadi', 'Punjabi', 'North Indian', 'South Indian', 'Jain cuisine'].map((cui) => {
                          const active = recipeInterests.includes(cui);
                          return (
                            <button
                              key={cui}
                              type="button"
                              onClick={() => setRecipeInterests((prev) => (active ? prev.filter((x) => x !== cui) : [...prev, cui]))}
                              className={`rounded-full px-3 py-1 text-xs font-bold border ${
                                active ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-white text-ink-700 border-ink-200'
                              }`}
                            >
                              {cui}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2.5">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        Pack Size &amp; Serving Preference (Optional)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {['250g', '500g', '1kg', 'No preference'].map((pk) => (
                          <button
                            key={pk}
                            type="button"
                            onClick={() => setPackSizePref(pk)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                              packSizePref === pk ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            {pk}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {['Small', 'Regular', 'Large', 'No preference'].map((sv) => (
                          <button
                            key={sv}
                            type="button"
                            onClick={() => setServingSizePref(sv)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                              servingSizePref === sv ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            {sv}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Integrated Morning Slot, Subscription Interest & Monthly Budget */}
                  <div className="sm:col-span-2 grid sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">Morning Slot &amp; Drop</p>
                      <select value={morningSlotPref} onChange={(e) => setMorningSlotPref(e.target.value)} className="input w-full text-xs">
                        <option>6:00 AM – 7:00 AM</option>
                        <option>7:00 AM – 8:00 AM</option>
                        <option>8:00 AM – 9:00 AM</option>
                        <option>No preference</option>
                      </select>
                      <select value={doorstepDropPref} onChange={(e) => setDoorstepDropPref(e.target.value)} className="input w-full text-xs">
                        <option>Silent bag drop – No bell</option>
                        <option>Ring bell / Direct handover</option>
                        <option>Leave with security</option>
                      </select>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">Subscription Interest</p>
                      <select value={subscriptionPref} onChange={(e) => setSubscriptionPref(e.target.value)} className="input w-full text-xs">
                        <option>One-time orders</option>
                        <option>Daily</option>
                        <option>Weekly</option>
                        <option>Fortnightly</option>
                        <option>Monthly</option>
                      </select>
                      <p className="text-[10px] text-ink-500">Survey preference only—does not activate billing.</p>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        Monthly Budget: ₹{monthlyBudget.toLocaleString('en-IN')}
                      </p>
                      <input
                        type="range"
                        min={1000}
                        max={10000}
                        step={500}
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                        className="w-full accent-[#064E35]"
                      />
                      <div className="flex justify-between text-[10px] text-ink-500 font-semibold">
                        <span>₹1,000</span>
                        <span>₹10,000</span>
                      </div>
                    </div>
                  </div>

                  <Field label="Preferred Delivery Slot">
                    <select
                      className="input-field"
                      value={info.delivery_preference}
                      onChange={(e) => updateInfo('delivery_preference', e.target.value)}
                    >
                      <option>Morning (8–9 AM)</option>
                      <option>Any time (Immediate Delivery)</option>
                    </select>
                  </Field>

                  {/* No Delivery / No Disturbance Time Range */}
                  <Field label="No Delivery / No Disturbance Time Window">
                    <select
                      className="input-field"
                      value={info.no_disturbance_time}
                      onChange={(e) => updateInfo('no_disturbance_time', e.target.value)}
                    >
                      <option value="None">None (Deliver anytime within slot)</option>
                      <option value="Morning 6:00 AM – 7:30 AM">Morning: Do not disturb 6:00 AM – 7:30 AM</option>
                      <option value="Morning 7:30 AM – 8:30 AM">Morning: Do not disturb 7:30 AM – 8:30 AM</option>
                      <option value="Morning 9:00 AM – 10:30 AM">Morning: Do not disturb 9:00 AM – 10:30 AM</option>
                      <option value="Afternoon 1:00 PM – 3:00 PM">Afternoon: Do not disturb 1:00 PM – 3:00 PM (Nap/Rest)</option>
                      <option value="Afternoon 3:00 PM – 5:00 PM">Afternoon: Do not disturb 3:00 PM – 5:00 PM</option>
                    </select>
                  </Field>

                  {/* Cut Vegetables & Recipe Packs Preferences (Clean community privacy) */}
                  <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2 rounded-2xl bg-stone-50 p-4 border border-stone-200">
                    <div>
                      <label className="label text-xs font-bold text-ink-900">
                        Cut Vegetables (Individual Variety)
                      </label>
                      <select
                        className="input-field mt-1"
                        value={info.cut_veg_option}
                        onChange={(e) => updateInfo('cut_veg_option', e.target.value)}
                      >
                        <option value="No preference">Whole vegetables preferred</option>
                        <option value="Fine Chopped (Leaves & Herbs)">Fine Chopped (Leafy greens &amp; herbs)</option>
                        <option value="Diced / Cubed (Gourds, Potatoes, Carrots)">Diced / Cubed (Staples &amp; gourds)</option>
                        <option value="Sliced / Rings (Salads & Onions)">Sliced / Rings (Salads &amp; onions)</option>
                        <option value="Peeled & Cleaned (Garlic, Peas, Beans)">Peeled &amp; Cleaned (Garlic, peas &amp; beans)</option>
                      </select>
                    </div>

                    <div>
                      <label className="label text-xs font-bold text-ink-900">
                        Ready-to-Cook Recipe Pack Preferences
                      </label>
                      <select
                        className="input-field mt-1"
                        value={info.recipe_pack_option}
                        onChange={(e) => updateInfo('recipe_pack_option', e.target.value)}
                      >
                        <option value="No preference">Regular kitchen preparation</option>
                        <option value="Daily Dal & Curry Prep Pack">Daily Dal &amp; Curry Prep Pack (Clean washed)</option>
                        <option value="Stir-fry & Sauté Vegetable Pack">Stir-fry &amp; Sauté Vegetable Pack</option>
                        <option value="Wholesome Soup & Broth Cut Kit">Wholesome Soup &amp; Broth Cut Kit</option>
                        <option value="Pure Saatvik / No Onion-Garlic Prep Pack">Saatvik Meal Prep Pack (No Root Veggies)</option>
                        <option value="Traditional Slow-Cook Stew & Sambhar Kit">Traditional Stew &amp; Stew Pack</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Section>

              {/* Seasonal Produces & Health Guidance Selection */}
              <div className="mt-10 rounded-3xl border border-gold-400/30 bg-gradient-to-r from-emerald-950 via-[#0e3321] to-[#071f14] p-5 text-white shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                      <HeartPulse className="h-3.5 w-3.5" /> Seasonal Health &amp; Botanical Guidance
                    </span>
                    <h2 className="mt-2 font-display text-lg sm:text-xl font-bold">
                      Ayurvedic &amp; Seasonal Schedule Breakdown
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-emerald-100/80">
                      Filter produce curated specifically for climate adaptation, nutritional balance, and dietary medical advisories.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'all', label: 'All Items' },
                      { id: 'all_year', label: 'બારેમાસ (12 Months)' },
                      { id: 'winter', label: 'શિયાળો (Winter)' },
                      { id: 'summer', label: 'ઉનાળો (Summer)' },
                      { id: 'monsoon', label: 'ચોમાસું (Monsoon)' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedSeason(s.id as Season | 'all')}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                          selectedSeason === s.id
                            ? 'bg-gold-500 text-ink-950 shadow-soft'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vegetables */}
              <ProductSection
                step="2"
                icon={Leaf}
                title="Vegetable preferences"
                desc="Select the vegetables you'd like, with quantity and how often you need them."
                products={grouped.vegetable}
                selections={selections}
                onQty={setQty}
                onFreq={setFreq}
                onStep={stepQty}
                onPreview={setPreviewProduct}
              />

              {/* Fruits */}
              <ProductSection
                step="3"
                icon={Apple}
                title="Fruit preferences"
                desc="Pick the fruits your household enjoys, with quantity and frequency."
                products={grouped.fruit}
                selections={selections}
                onQty={setQty}
                onFreq={setFreq}
                onStep={stepQty}
                onPreview={setPreviewProduct}
              />

              {/* Milk */}
              <ProductSection
                step="4"
                icon={Milk}
                title="Milk requirements"
                desc="Tell us your daily milk requirement and preferred type."
                products={grouped.milk}
                selections={selections}
                onQty={setQty}
                onFreq={setFreq}
                onStep={stepQty}
                onPreview={setPreviewProduct}
              />

              {/* Notes + submit */}
              <Section
                step="5"
                title="Anything else?"
                desc="Optional notes about preferences, packaging, or delivery instructions."
              >
                <Field label="Notes" className="sm:col-span-2">
                  <textarea
                    rows={3}
                    className="input-field resize-y"
                    value={info.notes}
                    onChange={(e) => updateInfo('notes', e.target.value)}
                    placeholder="e.g. Please pack spinach separately. Prefer unripe bananas."
                  />
                </Field>
              </Section>

              {/* Additive 12-Section Household Kitchen Preferences (All Optional) */}
              <div className="space-y-6 rounded-3xl border border-[#064E35]/15 bg-[#FFF9F0] p-5 sm:p-7">
                <div className="border-b border-[#064E35]/10 pb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5E9] px-3 py-1 text-xs font-bold text-[#064E35]">
                    12-Section Kitchen Profile (Optional Enhancements)
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#064E35]">
                    Household Composition, Lifestyle, Challenges &amp; Budget
                  </h3>
                </div>

                {/* Section 1: Household Composition */}
                <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">1. Household Composition (Optional)</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(
                      [
                        { key: 'adults', label: 'Adults' },
                        { key: 'children', label: 'Children (3–12 yrs)' },
                        { key: 'teens', label: 'Teenagers (13–18 yrs)' },
                        { key: 'elders', label: 'Elders (60+ yrs)' },
                      ] as const
                    ).map((grp) => (
                      <div key={grp.key} className="rounded-xl bg-stone-50 p-3 border border-ink-100 text-center">
                        <p className="text-[11px] font-bold text-ink-700">{grp.label}</p>
                        <div className="mt-2 flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: Math.max(0, p[grp.key] - 1) }))}
                            className="h-7 w-7 rounded-lg bg-white border border-ink-200 font-bold text-ink-700"
                          >
                            -
                          </button>
                          <span className="w-6 text-sm font-extrabold text-[#064E35]">{householdProfile[grp.key]}</span>
                          <button
                            type="button"
                            onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: p[grp.key] + 1 }))}
                            className="h-7 w-7 rounded-lg bg-white border border-ink-200 font-bold text-ink-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 2: Kitchen Lifestyle & Special Food Preferences */}
                <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">2. Kitchen Lifestyle &amp; Food Preferences</p>
                  <div className="flex flex-wrap gap-2">
                    {['Vegetarian', 'Jain', 'Vegan', 'Eggetarian', 'Non-Vegetarian', 'Mixed household'].map((opt) => {
                      const active = lifestyles.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setLifestyles((prev) => (active ? prev.filter((x) => x !== opt) : [...prev, opt]))}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                            active ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-stone-50 text-ink-700 border-ink-200'
                          }`}
                        >
                          {active ? '✓ ' : ''}{opt}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] font-bold text-ink-600 pt-1">Special Food Preferences:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Diabetic-friendly', 'Low salt', 'Low oil', 'High protein', 'Other'].map((sp) => {
                      const active = specialDiets.includes(sp);
                      return (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => setSpecialDiets((prev) => (active ? prev.filter((x) => x !== sp) : [...prev, sp]))}
                          className={`rounded-full px-3 py-1 text-[11px] font-bold border transition-all ${
                            active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-ink-700 border-ink-200'
                          }`}
                        >
                          {sp}
                        </button>
                      );
                    })}
                  </div>
                  {specialDiets.includes('Other') && (
                    <input
                      type="text"
                      value={dietOtherText}
                      onChange={(e) => setDietOtherText(e.target.value)}
                      placeholder="Please specify other food preference..."
                      className="input w-full text-xs mt-2"
                    />
                  )}
                </div>

                {/* Section 3: Key Kitchen Challenges */}
                <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                    3. What are the main challenges you face in managing your household kitchen?
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {[
                      'Running out of milk or daily essentials',
                      'Last-minute vegetable shortages',
                      'Not enough time to wash and cut vegetables',
                      'Refrigerator overload and food spoilage',
                      'Difficulty planning grocery purchases',
                      'Unexpected guests',
                      'Elderly meal planning',
                      'Festival and special-occasion planning',
                      'Other',
                    ].map((ch) => {
                      const active = kitchenChallenges.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setKitchenChallenges((prev) => (active ? prev.filter((x) => x !== ch) : [...prev, ch]))}
                          className={`rounded-xl px-3 py-2 text-left text-xs font-semibold border transition-all ${
                            active ? 'bg-[#EAF5E9] text-[#064E35] border-[#064E35]' : 'bg-stone-50 text-ink-700 border-ink-100'
                          }`}
                        >
                          {active ? '☑ ' : '☐ '}{ch}
                        </button>
                      );
                    })}
                  </div>
                  {kitchenChallenges.includes('Other') && (
                    <input
                      type="text"
                      value={challengeOtherText}
                      onChange={(e) => setChallengeOtherText(e.target.value)}
                      placeholder="Please specify other kitchen challenge..."
                      className="input w-full text-xs mt-2"
                    />
                  )}
                </div>

                {/* Section 8 & 9: Cuisine Interests + Pack & Serving Preferences */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-2.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">8. Recipe &amp; Cuisine Interests</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Gujarati', 'Kathiyawadi', 'Punjabi', 'North Indian', 'South Indian', 'Jain cuisine'].map((cui) => {
                        const active = recipeInterests.includes(cui);
                        return (
                          <button
                            key={cui}
                            type="button"
                            onClick={() => setRecipeInterests((prev) => (active ? prev.filter((x) => x !== cui) : [...prev, cui]))}
                            className={`rounded-full px-3 py-1 text-xs font-bold border ${
                              active ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-stone-50 text-ink-700 border-ink-200'
                            }`}
                          >
                            {cui}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-2.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">9. Pack Size &amp; Serving Preference</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['250g', '500g', '1kg', 'No preference'].map((pk) => (
                        <button
                          key={pk}
                          type="button"
                          onClick={() => setPackSizePref(pk)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                            packSizePref === pk ? 'bg-[#064E35] text-white border-[#064E35]' : 'bg-stone-50 text-ink-700 border-ink-200'
                          }`}
                        >
                          {pk}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Small', 'Regular', 'Large', 'No preference'].map((sv) => (
                        <button
                          key={sv}
                          type="button"
                          onClick={() => setServingSizePref(sv)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                            servingSizePref === sv ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-stone-50 text-ink-700 border-ink-200'
                          }`}
                        >
                          {sv}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 10, 11 & 12: Delivery Slot, Subscription Interest & Monthly Budget */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">10. Morning Slot &amp; Drop</p>
                    <select value={morningSlotPref} onChange={(e) => setMorningSlotPref(e.target.value)} className="input w-full text-xs">
                      <option>6:00 AM – 7:00 AM</option>
                      <option>7:00 AM – 8:00 AM</option>
                      <option>8:00 AM – 9:00 AM</option>
                      <option>No preference</option>
                    </select>
                    <select value={doorstepDropPref} onChange={(e) => setDoorstepDropPref(e.target.value)} className="input w-full text-xs">
                      <option>Silent bag drop – No bell</option>
                      <option>Ring bell / Direct handover</option>
                      <option>Leave with security</option>
                    </select>
                  </div>

                  <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">11. Subscription Interest</p>
                    <select value={subscriptionPref} onChange={(e) => setSubscriptionPref(e.target.value)} className="input w-full text-xs">
                      <option>One-time orders</option>
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Fortnightly</option>
                      <option>Monthly</option>
                    </select>
                    <p className="text-[10px] text-ink-500">Survey preference only—does not activate billing.</p>
                  </div>

                  <div className="rounded-2xl bg-white p-4 border border-ink-100 space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      12. Monthly Budget: ₹{monthlyBudget.toLocaleString('en-IN')}
                    </p>
                    <input
                      type="range"
                      min={1000}
                      max={10000}
                      step={500}
                      value={monthlyBudget}
                      onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                      className="w-full accent-[#064E35]"
                    />
                    <div className="flex justify-between text-[10px] text-ink-500 font-semibold">
                      <span>₹1,000</span>
                      <span>₹10,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {errors.selections && (
                <p className="mb-4 rounded-2xl bg-red-50 p-4 text-sm text-red-700" role="alert">
                  {errors.selections}
                </p>
              )}

              <div className="sticky bottom-4 z-10 mt-6">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white/95 p-4 shadow-lift backdrop-blur">
                  <p className="text-sm text-ink-600">
                    <span className="font-bold text-ink-900">{selectedCount}</span> product{selectedCount === 1 ? '' : 's'} selected
                  </p>
                  <button type="submit" className="btn-primary px-6 py-3" disabled={submitting}>
                    {submitting ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                    ) : (
                      <><Send className="h-4 w-4" /> Submit survey</>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Survey Product Image Preview Lightbox Modal */}
          {previewProduct && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-md animate-fade-in"
              onClick={() => setPreviewProduct(null)}
            >
              <div
                className="relative max-w-lg w-full overflow-hidden rounded-3xl bg-white shadow-2xl animate-scale-in border border-ink-100"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink-800 shadow-lift backdrop-blur-md transition-all hover:bg-white hover:scale-110"
                  aria-label="Close preview"
                >
                  ✕
                </button>
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-ink-100">
                  {previewProduct.image_url ? (
                    <img
                      src={previewProduct.image_url}
                      alt={previewProduct.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-ink-300">
                      <Leaf className="h-16 w-16" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent p-4 text-white">
                    <span className="rounded-full bg-brand-600/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      {previewProduct.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-ink-950">
                    {previewProduct.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-ink-600">
                    Standard unit: <span className="font-semibold text-ink-900">{previewProduct.unit}</span>
                  </p>
                  <div className="mt-6 flex justify-end pt-4 border-t border-ink-100">
                    <button
                      type="button"
                      onClick={() => setPreviewProduct(null)}
                      className="btn-primary px-6 py-2 text-sm"
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function Section({
  step,
  title,
  desc,
  children,
}: {
  step: string;
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <div className="flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-700 font-display text-sm font-bold text-white">
          {step}
        </span>
        <div>
          <h2 className="font-display text-xl font-bold text-ink-950 sm:text-2xl">{title}</h2>
          {desc && <p className="mt-1 text-sm text-ink-600">{desc}</p>}
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  className = '',
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="label">
        {label} {required && <span className="text-red-600" aria-hidden>*</span>}
      </label>
      {children}
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function ProductSection({
  step,
  icon: Icon,
  title,
  desc,
  products,
  selections,
  onQty,
  onFreq,
  onStep,
  onPreview,
}: {
  step: string;
  icon: React.ElementType;
  title: string;
  desc: string;
  products: Product[];
  selections: Record<string, { quantity: string; frequency: Freq }>;
  onQty: (id: string, qty: string) => void;
  onFreq: (id: string, freq: Freq) => void;
  onStep: (id: string, delta: number) => void;
  onPreview?: (p: Product) => void;
}) {
  if (products.length === 0) return null;
  return (
    <section className="mt-12">
      <div className="flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-700 font-display text-sm font-bold text-white">
          {step}
        </span>
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink-950 sm:text-2xl">
            <Icon className="h-5 w-5 text-brand-600" /> {title}
          </h2>
          <p className="mt-1 text-sm text-ink-600">{desc}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => {
          const qty = selections[p.id]?.quantity || '';
          const freq = selections[p.id]?.frequency ?? 'weekly';
          const active = Number(qty) > 0;
          const seasonalMatch = SEASONAL_CATALOGUE.find(
            (sp) => sp.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0]) ||
                    p.name.toLowerCase().includes(sp.name.toLowerCase().split(' ')[0])
          );

          return (
            <div
              key={p.id}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:shadow-card hover:-translate-y-0.5 ${
                active
                  ? 'border-brand-400 shadow-soft ring-1 ring-brand-300'
                  : 'border-ink-100 hover:border-brand-200'
              }`}
            >
              <div>
                <div
                  className="relative h-44 sm:h-48 w-full overflow-hidden bg-ink-100 cursor-pointer group"
                  onClick={() => onPreview && onPreview(p)}
                  title="Click to view full preview"
                >
                  {p.image_url ? (
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        active ? 'scale-105' : ''
                      }`}
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.onerror = null;
                        target.src = 'https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-ink-300">
                      <Icon className="h-8 w-8" />
                    </div>
                  )}
                  <span className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded-full bg-ink-950/80 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-sm">
                    🔍 View Preview
                  </span>
                  {active && (
                    <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white shadow-soft">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  )}
                  {seasonalMatch?.seasonLabel && (
                    <span className="absolute bottom-2 right-2 rounded-full bg-emerald-950/85 px-2.5 py-1 text-[10px] font-bold text-gold-300 backdrop-blur-sm border border-gold-400/20 shadow-sm">
                      {seasonalMatch.seasonLabel}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-bold text-ink-900">{p.name}</h3>
                      {seasonalMatch?.vernacularName && (
                        <p className="text-[11px] font-medium text-brand-700">{seasonalMatch.vernacularName}</p>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-ink-500">per {p.unit}</span>
                  </div>

                  {seasonalMatch?.medicalAdvisory && (
                    <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-[10px] sm:text-[11px] leading-tight text-amber-900 border border-amber-200">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 mt-0.5" />
                      <span>{seasonalMatch.medicalAdvisory}</span>
                    </div>
                  )}
                  {seasonalMatch?.nutritionalNotes && !seasonalMatch?.medicalAdvisory && (
                    <p className="mt-2 text-[11px] leading-tight text-ink-500 line-clamp-2">
                      "{seasonalMatch.nutritionalNotes}"
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 pt-0">
                {/* Quantity stepper */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-lg border border-ink-200 bg-white">
                    <button
                      type="button"
                      onClick={() => onStep(p.id, -0.5)}
                      className="flex h-9 w-9 items-center justify-center text-ink-600 hover:bg-ink-50 rounded-l-lg"
                      aria-label={`Decrease ${p.name} quantity`}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      inputMode="decimal"
                      className="h-9 w-14 border-x border-ink-200 text-center text-sm font-semibold text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
                      value={qty}
                      placeholder="0"
                      onChange={(e) => onQty(p.id, e.target.value)}
                      aria-label={`${p.name} quantity in ${p.unit}`}
                    />
                    <button
                      type="button"
                      onClick={() => onStep(p.id, 0.5)}
                      className="flex h-9 w-9 items-center justify-center text-ink-600 hover:bg-ink-50 rounded-r-lg"
                      aria-label={`Increase ${p.name} quantity`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-xs text-ink-500">{p.unit}</span>
                </div>

                {/* Frequency */}
                <div className="mt-3">
                  <span className="sr-only" id={`freq-${p.id}`}>Frequency for {p.name}</span>
                  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-labelledby={`freq-${p.id}`}>
                    {FREQS.map((f) => (
                      <button
                        key={f.value}
                        type="button"
                        role="radio"
                        aria-checked={freq === f.value}
                        onClick={() => onFreq(p.id, f.value)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          freq === f.value
                            ? 'bg-brand-600 text-white'
                            : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
