import { useEffect, useMemo, useState } from 'react';
import { AMUL_DAIRY_CATALOG } from '@/lib/amulDairyCatalog';
import { getSavedOnboardingRecord } from '@/components/MandatoryOnboardingModal';
import { VisualSelectionCard } from '@/components/VisualSelectionCard';
import { DIETARY_LIFESTYLE_VISUALS, HOUSEHOLD_MEMBER_VISUALS, PACK_SIZE_VISUALS, RECIPE_CUISINE_VISUALS, SERVING_SIZE_VISUALS } from '@/data/surveyVisualAssets';
import { sanitizeAddressInput } from '@/lib/addressValidation';
import {
  CUTTING_STYLES,
  SERVING_PACK_SIZES,
  READY_TO_COOK_OPTIONS,
  getUpcomingFestivals,
} from '@/lib/surveyPlanning';
import { DeliveryInstructionsAndRefundCard } from '@/components/DeliveryInstructionsAndRefundCard';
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
  User,
  Baby,
  GraduationCap,
  HeartHandshake,
  Utensils,
  Sparkles,
  Clock,
  BellOff,
  BellRing,
  ShieldCheck,
  Wallet,
  Package,
  ChefHat,
  Check,
} from 'lucide-react';
import {
  fetchProducts,
  submitSurvey,
  type Product,
  type SelectionItem
} from '@/lib/firestoreService';
import { SEASONAL_CATALOGUE, type Season, type SeasonalProduce } from '@/data/seasonalProduce';
import { navigate, PATHS } from '@/lib/router';
import { AnimalMoodProgress } from '@/components/AnimalMoodProgress';
import { ProductSkeleton, SubmissionLoadingState } from '@/components/BrandedLoading';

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
  const [surveyCategoryFilter, setSurveyCategoryFilter] = useState<'all' | 'vegetable' | 'fruit' | 'milk'>('all');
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
  const [dndFrom, setDndFrom] = useState('');
  const [dndTo, setDndTo] = useState('');
  const [freshCutPrep, setFreshCutPrep] = useState<string[]>(['Whole Only']);
  const [freshCutItems, setFreshCutItems] = useState<string[]>([]);
  const [cuttingStyles, setCuttingStyles] = useState<string[]>([]);
  const [freshCutPackSize, setFreshCutPackSize] = useState<string>('500 g');
  const [readyToCookPref, setReadyToCookPref] = useState<string>(READY_TO_COOK_OPTIONS[0]);
  const [allFestivals, setAllFestivals] = useState<boolean>(false);
  const [festivals, setFestivals] = useState<string[]>([]);
  const [guestVisits, setGuestVisits] = useState('1–2');
  const [advanceReminder, setAdvanceReminder] = useState('3 days');
  const [subscriptionPref, setSubscriptionPref] = useState('One-time orders');
  const [monthlyBudget, setMonthlyBudget] = useState<number>(5000);
  const [showReview, setShowReview] = useState(false);
  const [wizardStep, setWizardStep] = useState<number>(0);

  // Auto-save draft to localStorage & prefill from mandatory onboarding
  useEffect(() => {
    try {
      const onboarding = getSavedOnboardingRecord();
      const raw = localStorage.getItem('jvlsd_survey_draft');
      const parsed = raw ? JSON.parse(raw) : {};
      setInfo((prev) => ({
        ...prev,
        ...(onboarding
          ? {
              mobile: prev.mobile || onboarding.mobile || '',
              postal_code: prev.postal_code || onboarding.pincode || '',
              city: prev.city || onboarding.address.city || '',
              state: prev.state || onboarding.address.state || '',
              address_line:
                prev.address_line ||
                [
                  onboarding.address.houseFlat,
                  onboarding.address.blockWing,
                  onboarding.address.societyBldg,
                  onboarding.address.streetRoad,
                ]
                  .filter(Boolean)
                  .join(', '),
            }
          : {}),
        ...(parsed.info || {}),
      }));
      if (parsed.selections) setSelections(parsed.selections);
      if (parsed.freshCutPrep) setFreshCutPrep(parsed.freshCutPrep);
      if (parsed.freshCutItems) setFreshCutItems(parsed.freshCutItems);
      if (parsed.festivals) setFestivals(parsed.festivals);
      if (parsed.guestVisits) setGuestVisits(parsed.guestVisits);
      if (parsed.advanceReminder) setAdvanceReminder(parsed.advanceReminder);
      if (parsed.dndFrom) setDndFrom(parsed.dndFrom);
      if (parsed.dndTo) setDndTo(parsed.dndTo);
      if (parsed.cuttingStyles) setCuttingStyles(parsed.cuttingStyles);
      if (parsed.freshCutPackSize) setFreshCutPackSize(parsed.freshCutPackSize);
      if (parsed.readyToCookPref) setReadyToCookPref(parsed.readyToCookPref);
      if (parsed.householdProfile) setHouseholdProfile(parsed.householdProfile);
      if (parsed.lifestyles) setLifestyles(parsed.lifestyles);
      if (parsed.specialDiets) setSpecialDiets(parsed.specialDiets);
      if (parsed.kitchenChallenges) setKitchenChallenges(parsed.kitchenChallenges);
      if (parsed.recipeInterests) setRecipeInterests(parsed.recipeInterests);
      if (parsed.packSizePref) setPackSizePref(parsed.packSizePref);
      if (parsed.servingSizePref) setServingSizePref(parsed.servingSizePref);
      if (parsed.morningSlotPref) setMorningSlotPref(parsed.morningSlotPref);
      if (parsed.doorstepDropPref) setDoorstepDropPref(parsed.doorstepDropPref);
      if (parsed.subscriptionPref) setSubscriptionPref(parsed.subscriptionPref);
      if (typeof parsed.monthlyBudget === 'number') setMonthlyBudget(parsed.monthlyBudget);
      if (typeof parsed.wizardStep === 'number' && parsed.wizardStep >= 0 && parsed.wizardStep <= 14) {
        setWizardStep(parsed.wizardStep);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        'jvlsd_survey_draft',
        JSON.stringify({
          info,
          selections,
          freshCutPrep,
          freshCutItems,
          cuttingStyles,
          freshCutPackSize,
          readyToCookPref,
          householdProfile,
          lifestyles,
          specialDiets,
          kitchenChallenges,
          recipeInterests,
          packSizePref,
          servingSizePref,
          morningSlotPref,
          doorstepDropPref,
          subscriptionPref,
          monthlyBudget,
          festivals,
          guestVisits,
          advanceReminder,
          dndFrom,
          dndTo,
          wizardStep,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [info, selections, freshCutPrep, freshCutItems, cuttingStyles, freshCutPackSize, readyToCookPref, householdProfile, lifestyles, specialDiets, kitchenChallenges, recipeInterests, packSizePref, servingSizePref, morningSlotPref, doorstepDropPref, subscriptionPref, monthlyBudget, festivals, guestVisits, advanceReminder, dndFrom, dndTo, wizardStep]);

  const prefillDailyStaples = () => {
    const next: Record<string, { quantity: string; frequency: Freq }> = { ...selections };
    for (const p of products) {
      const n = p.name.toLowerCase();
      if (n.includes('tomato') || n.includes('onion') || n.includes('potato') || n.includes('spinach') || n.includes('milk')) {
        if (!next[p.id] || Number(next[p.id].quantity) <= 0) {
          next[p.id] = { quantity: '1', frequency: n.includes('milk') ? 'daily' : 'weekly' };
        }
      }
    }
    setSelections(next);
  };

  const goToWizardStep = (stepNum: number) => {
    const clamped = Math.max(1, Math.min(10, stepNum));
    setWizardStep(clamped);
    if (clamped === 3) setSurveyCategoryFilter('vegetable');
    else if (clamped === 4) setSurveyCategoryFilter('fruit');
    else if (clamped === 5) setSurveyCategoryFilter('milk');
    else setSurveyCategoryFilter('all');

    window.scrollTo({ top: 140, behavior: 'smooth' });
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await fetchProducts();
        if (!active) return;

        // Ensure all 4 Dairy & Morning Essentials options are always present in the Milk section (matching OrderPage)
        const REQUIRED_DAIRY: Product[] = [
          { id: 'dairy-buffalo-milk', name: 'Pure Farm Buffalo Milk (500ml Pouch)', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: '500ml pouch', price: 38, available_today: true, display_order: 29 },
          { id: 'dairy-curd-chaas', name: 'Cultured Curd (Dahi) & Spiced Chaas', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: 'pack', price: 40, available_today: true, display_order: 30 },
          { id: 'dairy-paneer-ghee', name: 'Fresh Malai Paneer & Desi Cow Ghee', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: 'pack', price: 95, available_today: true, display_order: 31 },
          ...AMUL_DAIRY_CATALOG.map((item, idx) => ({
            id: item.id,
            name: item.name,
            category: 'milk' as const,
            image_url: item.imageUrl,
            unit: item.unit,
            price: item.subcategory === 'Packet Milk' ? 30 : 45,
            available_today: true,
            display_order: 32 + idx,
          })),
        ];
        const existingNames = new Set(data.map((p) => p.name.toLowerCase()));
        const missingDairy = REQUIRED_DAIRY.filter(
          (d) => !existingNames.has(d.name.toLowerCase())
        );
        setProducts([...data, ...missingDairy]);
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
        delivery_preferences: {
          morning_slot: morningSlotPref,
          doorstep_drop: doorstepDropPref,
          dnd_from: dndFrom || undefined,
          dnd_to: dndTo || undefined,
        },
        fresh_cut_preferences: {
          prep_styles: freshCutPrep,
          common_items: freshCutItems,
          cutting_styles: cuttingStyles,
          pack_size: freshCutPackSize,
          ready_to_cook_preference: readyToCookPref,
        },
        festival_planning: {
          festivals,
          guest_visits: guestVisits,
          advance_reminder: advanceReminder,
        },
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
    <div className="pt-2">
      {/* Compact Header / Survey Banner */}
      <section className="bg-gradient-to-r from-[#0c2e1f] via-[#123d29] to-[#071d13] text-white border-b border-gold-400/20">
        <div className="container-page py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-gold-300">
              <ClipboardList className="h-3 w-3" /> Household Procurement Survey · JVLSD-FD
            </span>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
              A Few Simple Steps Towards a Better-Planned Kitchen
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-emerald-100/90 max-w-2xl">
              Complete the survey at your own pace. Save your progress and continue whenever convenient.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emerald-100 shrink-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
              <Leaf className="h-3 w-3 text-gold-300" /> Your Privacy Matters
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
              <Truck className="h-3 w-3 text-gold-300" /> Mobile OTP Protected
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-1 text-amber-200">
              🎁 10% Loyalty Plan
            </span>
          </div>
        </div>
      </section>

      <section className="py-5 sm:py-8">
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

          {loading && <ProductSkeleton count={8} />}

          {loadError && (
            <div className="rounded-2xl bg-red-50 p-6 text-red-700">{loadError}</div>
          )}

          {!loading && !loadError && (
            <form onSubmit={onSubmit} noValidate>
              {(() => {
                const checks = [
                  Boolean(info.customer_name.trim()),
                  Boolean(info.mobile.trim()),
                  Boolean(info.address_line.trim()),
                  Boolean(info.postal_code.trim()),
                  selectedCount > 0,
                  lifestyles.length > 0 || kitchenChallenges.length > 0 || recipeInterests.length > 0,
                ];
                const pct = Math.max(
                  Math.round((checks.filter(Boolean).length / checks.length) * 100),
                  Math.round(((wizardStep - 1) / 9) * 100)
                );
                return (
                  <div className="mb-5 rounded-2xl bg-white shadow-soft">
                    <AnimalMoodProgress
                      mode="survey"
                      percent={pct}
                      title={`Kitchen Profile & Survey Progress (${pct}%)`}
                      subtitle={
                        pct >= 100
                          ? 'Everything is filled—ready for a big hug & your personalized fresh plan!'
                          : 'Fill your address, select produce preferences, and complete your kitchen profile.'
                      }
                    />
                  </div>
                );
              })()}
              {/* Welcome Screen (Screen 0) */}
              {wizardStep === 0 && (
                <div className="mb-6 rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-soft space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-100 pb-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                        JVLSD-FD · Fresh Daily Direct Delivery
                      </p>
                      <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#064E35]">
                        Plan Your Household Kitchen Needs
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-ink-600">
                        Franchisee of Shakwala.com · Launching January 2027 in Your Neighbourhood
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-bold text-amber-900">
                      🚀 Launching Jan 2027
                    </span>
                  </div>

                  <p className="text-sm text-ink-700 leading-relaxed">
                    Every morning begins in the kitchen. Help us understand your family&apos;s fresh vegetables, fruits, dairy,
                    fresh-cut, and delivery preferences so we can plan fresher, zero-waste daily deliveries for your home.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { icon: '🥬', title: 'Fresh Vegetables', sub: 'Farm-sourced daily' },
                      { icon: '🍎', title: 'Fresh Fruits', sub: 'Seasonal & ripe' },
                      { icon: '🥛', title: 'Amul & Dairy', sub: 'Morning essentials' },
                      { icon: '🥗', title: 'Fresh-Cut & Kits', sub: 'Zero prep worries' },
                    ].map((card) => (
                      <div key={card.title} className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3.5 text-center">
                        <div className="text-2xl">{card.icon}</div>
                        <p className="mt-1.5 text-xs font-bold text-[#064E35]">{card.title}</p>
                        <p className="text-[11px] text-ink-500">{card.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-ink-500">
                      🔒 100% Private &amp; Secure · OTP Protected · Takes ~3–5 minutes
                    </p>
                    <button
                      type="button"
                      onClick={() => goToWizardStep(1)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#064E35] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-900 transition-colors"
                    >
                      {Object.keys(selections).length > 0 || info.customer_name ? 'Continue Survey →' : 'Start Survey →'}
                    </button>
                  </div>
                </div>
              )}

              {/* 14-Step Guided Wizard Bar (matching client reference) */}
              {wizardStep >= 1 && (
              <div className="mb-6 rounded-2xl border border-emerald-200 bg-white p-4 shadow-soft space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                    Step {wizardStep} of 14 <span className="ml-2 text-[10px] font-semibold text-emerald-600">✓ Draft saved</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goToWizardStep(wizardStep - 1)}
                      className="rounded-lg border border-ink-200 px-3 py-1 text-xs font-bold text-ink-700 hover:bg-ink-50"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      disabled={wizardStep >= 14}
                      onClick={() => goToWizardStep(wizardStep + 1)}
                      className="rounded-lg bg-[#064E35] px-3 py-1 text-xs font-bold text-white disabled:opacity-40 hover:bg-emerald-900"
                    >
                      Next →
                    </button>
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                  <div
                    className="h-full rounded-full bg-[#16794B] transition-all duration-300"
                    style={{ width: `${Math.round((wizardStep / 14) * 100)}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { n: 1, label: '1. Family' },
                    { n: 2, label: '2. Lifestyle' },
                    { n: 3, label: '3. Challenges' },
                    { n: 4, label: '4. Vegetables' },
                    { n: 5, label: '5. Fruits' },
                    { n: 6, label: '6. Dairy' },
                    { n: 7, label: '7. Fresh-Cut' },
                    { n: 8, label: '8. Recipes' },
                    { n: 9, label: '9. Pack Size' },
                    { n: 10, label: '10. Festivals' },
                    { n: 11, label: '11. Delivery' },
                    { n: 12, label: '12. Budget' },
                    { n: 13, label: '13. Notes' },
                    { n: 14, label: '14. Review' },
                  ].map((st) => (
                    <button
                      key={st.n}
                      type="button"
                      onClick={() => goToWizardStep(st.n)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                        wizardStep === st.n
                          ? 'bg-[#064E35] text-white'
                          : 'bg-stone-100 text-ink-600 hover:bg-emerald-50'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
              )}

              {/* Customer information (Steps 1, 2, 3, 7, 8, 9, 10, 11, 12) */}
              {(wizardStep === 1 || wizardStep === 2 || wizardStep === 3 || wizardStep === 7 || wizardStep === 8 || wizardStep === 9 || wizardStep === 10 || wizardStep === 11 || wizardStep === 12) && (
              <Section
                step={String(wizardStep)}
                title={
                  wizardStep === 1 ? 'Personal Information & Family Profile' :
                  wizardStep === 2 ? 'Kitchen Lifestyle & Dietary Preferences' :
                  wizardStep === 3 ? 'Daily Kitchen Challenges' :
                  wizardStep === 7 ? 'Fresh-Cut & Preparation Preferences' :
                  wizardStep === 8 ? 'Recipe-Ready Kits' :
                  wizardStep === 9 ? 'Pack Size & Serving Preferences' :
                  wizardStep === 10 ? 'Festival & Guest Planning' :
                  wizardStep === 11 ? 'Delivery Preferences' :
                  'Subscription & Monthly Budget'
                }
                desc={
                  wizardStep === 1 ? 'Structured address & DIGIPIN capture (saved in capital letters as required for business billing and route planning).' :
                  wizardStep === 2 ? 'Select your household dietary lifestyle, special diets, and Ayurvedic preferences.' :
                  wizardStep === 3 ? 'Tell us which daily kitchen challenges your household faces.' :
                  wizardStep === 7 ? 'Choose how you would like your vegetables and fruits prepared and cut.' :
                  wizardStep === 8 ? 'Select your preferred cuisines and ready-to-cook recipe packs.' :
                  wizardStep === 9 ? 'Choose your preferred pack sizes and serving portions.' :
                  wizardStep === 10 ? 'Plan ahead for upcoming festivals, guests, and advance reminders.' :
                  wizardStep === 11 ? 'Set your preferred morning delivery slot, doorstep drop method, and do-not-disturb window.' :
                  'Select your subscription interest and comfortable monthly kitchen budget.'
                }
              >
                {wizardStep === 1 && (
                <div className="sm:col-span-2 grid gap-5 sm:grid-cols-2">
                  {info.customer_name && info.mobile && info.address_line && info.postal_code && (
                    <div className="sm:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5 text-xs">
                        <p className="font-extrabold uppercase tracking-wider text-[#064E35]">
                          ✓ Verified Profile &amp; Address Prefilled
                        </p>
                        <p className="font-bold text-ink-900">
                          {info.customer_name} · +91 {info.mobile}
                        </p>
                        <p className="text-ink-600">
                          {info.address_line}, {info.city} — {info.postal_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToWizardStep(2)}
                        className="rounded-xl bg-[#064E35] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900"
                      >
                        Confirm &amp; Continue →
                      </button>
                    </div>
                  )}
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
                      onChange={(e) => updateInfo('address_line', sanitizeAddressInput(e.target.value))}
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
                        onChange={(e) => updateInfo('city', sanitizeAddressInput(e.target.value))}
                      />
                    </Field>
                    <Field label="State" required>
                      <input
                        type="text"
                        className="input-field uppercase tracking-wide"
                        value={info.state}
                        onChange={(e) => updateInfo('state', sanitizeAddressInput(e.target.value))}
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
                  <div id="survey-step-1" className="scroll-mt-36 sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      <Users className="h-4 w-4 text-emerald-600" />
                      Household Composition (Optional)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(
                        [
                          { key: 'adults', label: 'Adults', Icon: User, color: 'bg-emerald-50 text-emerald-700' },
                          { key: 'children', label: 'Children (3–12 yrs)', Icon: Baby, color: 'bg-amber-50 text-amber-700' },
                          { key: 'teens', label: 'Teenagers (13–18 yrs)', Icon: GraduationCap, color: 'bg-sky-50 text-sky-700' },
                          { key: 'elders', label: 'Elders (60+ yrs)', Icon: HeartHandshake, color: 'bg-purple-50 text-purple-700' },
                        ] as const
                      ).map((grp) => (
                        <div key={grp.key} className="rounded-xl bg-white p-3 border border-ink-100 text-center shadow-xs">
                          <div className="relative mb-2.5 h-36 w-full overflow-hidden rounded-lg bg-stone-100">
                            <img
                              src={HOUSEHOLD_MEMBER_VISUALS[grp.key]}
                              alt={grp.label}
                              loading="lazy"
                              className="h-full w-full object-cover object-[center_30%]"
                            />
                            <div className={`absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full shadow-xs ${grp.color}`}>
                              <grp.Icon className="h-3.5 w-3.5" />
                            </div>
                          </div>
                          <p className="text-[11px] font-bold text-ink-700">{grp.label}</p>
                          <div className="mt-2 flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: Math.max(0, p[grp.key] - 1) }))}
                              className="h-7 w-7 rounded-lg bg-stone-50 border border-ink-200 font-bold text-ink-700 hover:bg-stone-100"
                            >
                              -
                            </button>
                            <span className="w-6 text-sm font-extrabold text-[#064E35]">{householdProfile[grp.key]}</span>
                            <button
                              type="button"
                              onClick={() => setHouseholdProfile((p) => ({ ...p, [grp.key]: p[grp.key] + 1 }))}
                              className="h-7 w-7 rounded-lg bg-stone-50 border border-ink-200 font-bold text-ink-700 hover:bg-stone-100"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                )}

                  {/* Integrated Kitchen Lifestyle & Food Preferences (Step 2) */}
                  {wizardStep === 2 && (
                  <div className="sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      <Utensils className="h-4 w-4 text-emerald-600" />
                      Kitchen Lifestyle &amp; Food Preferences (Optional)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {['Vegetarian', 'Jain', 'Vegan', 'Eggetarian', 'Non-Vegetarian', 'Mixed household'].map((opt) => {
                        const active = lifestyles.includes(opt);
                        return (
                          <VisualSelectionCard
                            key={opt}
                            label={opt}
                            imageUrl={DIETARY_LIFESTYLE_VISUALS[opt]}
                            selected={active}
                            onSelect={() => setLifestyles((prev) => (active ? prev.filter((x) => x !== opt) : [...prev, opt]))}
                          />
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
                        className="input w-full text-sm mt-2"
                      />
                    )}
                  </div>
                  )}

                  {/* Integrated Key Kitchen Challenges */}
                  {wizardStep === 3 && (
                  <div id="survey-step-2" className="scroll-mt-36 sm:col-span-2 rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-3">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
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
                        className="input w-full text-sm mt-2"
                      />
                    )}
                  </div>
                  )}

                  {/* Integrated Recipe/Cuisine Interests & Pack/Serving Preference */}
                  {(wizardStep === 8 || wizardStep === 9) && (
                  <div id="survey-step-7" className="scroll-mt-36 sm:col-span-2 grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2.5">
                      <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        <ChefHat className="h-4 w-4 text-emerald-600" />
                        Recipe &amp; Cuisine Interests (Optional)
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[
                          { name: 'Gujarati', sub: 'ગુજરાતી', icon: '🍲' },
                          { name: 'Kathiyawadi', sub: 'કાઠિયાવાડી', icon: '🍛' },
                          { name: 'Punjabi', sub: 'પંજાબી', icon: '🥘' },
                          { name: 'North Indian', sub: 'ઉત્તર ભારતીય', icon: '🫕' },
                          { name: 'South Indian', sub: 'દક્ષિણ ભારતીય', icon: '🥞' },
                          { name: 'Jain cuisine', sub: 'જૈન', icon: '🥗' },
                        ].map((cui) => {
                          const active = recipeInterests.includes(cui.name);
                          return (
                            <button
                              key={cui.name}
                              type="button"
                              onClick={() => setRecipeInterests((prev) => (active ? prev.filter((x) => x !== cui.name) : [...prev, cui.name]))}
                              className={`flex flex-col items-center rounded-xl p-2 text-center border transition-all overflow-hidden ${
                                active
                                  ? 'bg-[#064E35] text-white border-[#064E35] shadow-sm'
                                  : 'bg-white text-ink-700 border-ink-200 hover:border-emerald-300'
                              }`}
                            >
                              <div className="relative mb-1.5 h-20 w-full overflow-hidden rounded-lg bg-stone-100">
                                <img
                                  src={RECIPE_CUISINE_VISUALS[cui.name] || '/images/survey/dietary/vegetarian.jpg'}
                                  alt={cui.name}
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute bottom-1 right-1 rounded-full bg-white/90 px-1.5 py-0.5 text-xs shadow-xs">{cui.icon}</span>
                              </div>
                              <span className="text-[11px] font-bold leading-tight">{cui.name}</span>
                              <span className={`text-[10px] ${active ? 'text-emerald-200' : 'text-ink-400'}`}>{cui.sub}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2.5">
                      <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        <Package className="h-4 w-4 text-emerald-600" />
                        Pack Size &amp; Serving Preference (Optional)
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {[
                          { id: '250g', sub: 'Small pack' },
                          { id: '500g', sub: 'Regular pack' },
                          { id: '1kg', sub: 'Family pack' },
                          { id: 'No preference', sub: 'Flexible' },
                        ].map((pk) => (
                          <button
                            key={pk.id}
                            type="button"
                            onClick={() => setPackSizePref(pk.id)}
                            className={`rounded-xl px-2 py-2 text-center border transition-all ${
                              packSizePref === pk.id ? 'bg-[#064E35] text-white border-[#064E35] shadow-xs' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            <img src={PACK_SIZE_VISUALS[pk.id]} alt={pk.id} className="mx-auto mb-1 h-9 w-12 rounded-md object-contain" />
                            <div className="text-xs font-bold">{pk.id}</div>
                            <div className={`text-[10px] ${packSizePref === pk.id ? 'text-emerald-200' : 'text-ink-400'}`}>{pk.sub}</div>
                          </button>
                        ))}
                      </div>
                      <p className="text-[11px] font-bold text-ink-500 pt-1">Per Person Serve Preference:</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {[
                          { id: 'Small', sub: '~75g' },
                          { id: 'Regular', sub: '~100g' },
                          { id: 'Large', sub: '~150g' },
                          { id: 'No preference', sub: 'Any' },
                        ].map((sv) => (
                          <button
                            key={sv.id}
                            type="button"
                            onClick={() => setServingSizePref(sv.id)}
                            className={`rounded-xl px-2 py-1.5 text-center border transition-all ${
                              servingSizePref === sv.id ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs' : 'bg-white text-ink-700 border-ink-200'
                            }`}
                          >
                            <img src={SERVING_SIZE_VISUALS[sv.id]} alt={sv.id} className="mx-auto mb-1 h-9 w-12 rounded-md object-contain" />
                            <div className="text-xs font-bold">{sv.id}</div>
                            <div className={`text-[10px] ${servingSizePref === sv.id ? 'text-emerald-100' : 'text-ink-400'}`}>{sv.sub}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  )}

                  {/* Integrated Morning Slot, Subscription Interest & Monthly Budget */}
                  {(wizardStep === 7 || wizardStep === 10 || wizardStep === 11 || wizardStep === 12) && (
                  <>
                  <div id="survey-step-8" className="scroll-mt-36 sm:col-span-2 grid sm:grid-cols-3 grid-flow-dense items-start gap-4">
                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2">
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                        <Clock className="h-4 w-4 text-emerald-600" />
                        Morning Slot &amp; Drop
                      </p>
                      <select value={morningSlotPref} onChange={(e) => setMorningSlotPref(e.target.value)} className="input w-full text-sm">
                        <option>6:00 AM – 7:00 AM</option>
                        <option>7:00 AM – 8:00 AM</option>
                        <option>8:00 AM – 9:00 AM</option>
                        <option>No preference</option>
                      </select>
                      <select value={doorstepDropPref} onChange={(e) => setDoorstepDropPref(e.target.value)} className="input w-full text-sm">
                        <option>Silent bag drop – No bell</option>
                        <option>Ring bell / Direct handover</option>
                        <option>Leave with security</option>
                      </select>
                      <div className="rounded-xl border border-emerald-200/70 bg-white p-2.5 space-y-1.5">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                          No-Delivery / Do Not Disturb (Optional)
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <label className="flex items-center gap-1.5 rounded-lg border border-ink-200 bg-stone-50/70 px-2.5 py-1.5 text-xs">
                            <span className="font-bold text-ink-500">From</span>
                            <input
                              type="time"
                              value={dndFrom}
                              onChange={(e) => setDndFrom(e.target.value)}
                              className="w-full bg-transparent text-xs font-semibold text-ink-900 focus:outline-none"
                            />
                          </label>
                          <label className="flex items-center gap-1.5 rounded-lg border border-ink-200 bg-stone-50/70 px-2.5 py-1.5 text-xs">
                            <span className="font-bold text-ink-500">To</span>
                            <input
                              type="time"
                              value={dndTo}
                              onChange={(e) => setDndTo(e.target.value)}
                              className="w-full bg-transparent text-xs font-semibold text-ink-900 focus:outline-none"
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Fresh-Cut & Ready-to-Cook */}
                    <div className="sm:col-span-3 rounded-2xl border border-emerald-200/80 bg-white p-4 sm:p-5 shadow-soft space-y-3">
                      <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 text-sm">
                            🥗
                          </span>
                          <div>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                              Fresh-Cut &amp; Ready-to-Cook
                            </p>
                            <p className="text-[10px] text-ink-500 font-medium">Zero-plastic hygienic prep</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: 'Whole Only', icon: '🥬' },
                          { label: 'Washed', icon: '💧' },
                          { label: 'Peeled', icon: '🔪' },
                          { label: 'Chopped', icon: '🥗' },
                          { label: 'Mixed Packs', icon: '📦' },
                        ].map(({ label: prep, icon }) => (
                          <button
                            key={prep}
                            type="button"
                            onClick={() =>
                              setFreshCutPrep((prev) =>
                                prev.includes(prep) ? prev.filter((p) => p !== prep) : [...prev, prep]
                              )
                            }
                            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold border transition-all hover:scale-[1.02] ${
                              freshCutPrep.includes(prep)
                                ? 'border-emerald-700 bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/25'
                                : 'border-emerald-100 bg-stone-50/70 text-ink-700 hover:bg-emerald-50'
                            }`}
                          >
                            <span>{icon}</span> {prep}
                          </button>
                        ))}
                      </div>
                      <div className="pt-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500 mb-1.5">
                          Common Kitchen Prep Items
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { label: 'Chopped Onion', icon: '🧅' },
                            { label: 'Diced Tomato', icon: '🍅' },
                            { label: 'Peeled Garlic', icon: '🧄' },
                            { label: 'Peeled Ginger', icon: '🫚' },
                            { label: 'Curry Base Pack', icon: '🍛' },
                            { label: 'Salad Pack', icon: '🥗' },
                          ].map(({ label: item, icon }) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() =>
                                setFreshCutItems((prev) =>
                                  prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
                                )
                              }
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold border transition-all hover:scale-[1.02] ${
                                freshCutItems.includes(item)
                                  ? 'border-amber-600 bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-sm ring-2 ring-amber-500/25'
                                  : 'border-ink-200/80 bg-white text-ink-700 hover:bg-amber-50'
                              }`}
                            >
                              <span>{icon}</span> {item}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                          Cutting Styles (Select all that apply)
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {CUTTING_STYLES.map((cs) => (
                            <VisualSelectionCard
                              key={cs.id}
                              label={cs.label}
                              description={`${cs.example} · ${cs.description}`}
                              visual={cs.icon}
                              selected={cuttingStyles.includes(cs.label)}
                              onSelect={() =>
                                setCuttingStyles((prev) =>
                                  prev.includes(cs.label) ? prev.filter((c) => c !== cs.label) : [...prev, cs.label]
                                )
                              }
                            />
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                          Single-Person Serving Packs
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: '250 g', desc: 'Smaller portion preference', icon: '🥗' },
                            { value: '500 g', desc: 'Larger portion preference', icon: '🧺' },
                            { value: 'Custom quantity', desc: 'Specify your own', icon: '⚖️' },
                          ].map((pk) => (
                            <VisualSelectionCard
                              key={pk.value}
                              label={pk.value}
                              description={pk.desc}
                              visual={pk.icon}
                              selected={freshCutPackSize === pk.value}
                              onSelect={() => setFreshCutPackSize(pk.value)}
                            />
                          ))}
                        </div>
                      </div>
                        <div className="rounded-xl border border-ink-100 bg-stone-50/70 p-2.5">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-ink-500 mb-1">
                            Ready-to-Cook Preference
                          </label>
                          <select
                            value={readyToCookPref}
                            onChange={(e) => setReadyToCookPref(e.target.value)}
                            className="w-full bg-transparent text-xs font-bold text-ink-900 focus:outline-none"
                          >
                            {READY_TO_COOK_OPTIONS.map((opt) => (
                              <option key={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => navigate(PATHS.order)}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 underline hover:text-emerald-950"
                        >
                          Explore Ready-to-Cook Options →
                        </button>
                      </div>
                    </div>

                    {/* Festival & Guest Planning */}
                    <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-white to-amber-50/30 p-4 sm:p-5 shadow-soft space-y-3">
                      <div className="flex items-center justify-between border-b border-amber-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-800 text-sm">
                            🪔
                          </span>
                          <div>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">
                              Festival &amp; Guest Planning
                            </p>
                            <p className="text-[10px] text-ink-500 font-medium">Celebrate stress-free with pre-planned baskets</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
                          Upcoming 3-Month Regional Festivals ({info.city || info.state || 'India'})
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            const next = !allFestivals;
                            setAllFestivals(next);
                            if (next) {
                              setFestivals(getUpcomingFestivals(`${info.city} ${info.state}`).map((f) => f.name));
                            }
                          }}
                          className={`rounded-full px-3 py-1 text-[10px] font-extrabold border transition-colors ${
                            allFestivals
                              ? 'border-amber-600 bg-amber-600 text-white'
                              : 'border-amber-300 bg-white text-amber-900'
                          }`}
                        >
                          {allFestivals ? '✓ All Festivals Selected' : 'Select All Festivals'}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {getUpcomingFestivals(`${info.city} ${info.state}`).map((fest) => (
                          <button
                            key={fest.id}
                            type="button"
                            onClick={() => {
                              setAllFestivals(false);
                              setFestivals((prev) =>
                                prev.includes(fest.name) ? prev.filter((f) => f !== fest.name) : [...prev, fest.name]
                              );
                            }}
                            title={fest.description}
                            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold border transition-all hover:scale-[1.02] ${
                              festivals.includes(fest.name)
                                ? 'border-emerald-700 bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/25'
                                : 'border-amber-200/70 bg-white text-ink-700 hover:bg-amber-50'
                            }`}
                          >
                            <span>{fest.icon}</span> {fest.name}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <div className="rounded-xl border border-ink-100 bg-white p-2.5">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-ink-500 mb-1">
                            👥 Guest Visits / Mo
                          </label>
                          <select value={guestVisits} onChange={(e) => setGuestVisits(e.target.value)} className="w-full bg-transparent text-xs font-bold text-ink-900 focus:outline-none">
                            <option>1–2</option>
                            <option>3–4</option>
                            <option>5+</option>
                          </select>
                        </div>
                        <div className="rounded-xl border border-ink-100 bg-white p-2.5">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-ink-500 mb-1">
                            ⏰ Advance Reminder
                          </label>
                          <select value={advanceReminder} onChange={(e) => setAdvanceReminder(e.target.value)} className="w-full bg-transparent text-xs font-bold text-ink-900 focus:outline-none">
                            <option>3 days</option>
                            <option>7 days</option>
                            <option>15 days</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Delivery & Collection Instructions (Compact Summary) */}
                    <div className="pt-2 space-y-1.5">
                      <DeliveryInstructionsAndRefundCard deliveryMethod={doorstepDropPref} compact />
                      <div className="text-right">
                        <button
                          type="button"
                          onClick={() => navigate(PATHS.terms)}
                          className="text-[11px] font-bold text-emerald-800 underline hover:text-emerald-950"
                        >
                          Read Full Delivery &amp; Refund Policy →
                        </button>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 p-4 border border-ink-100 space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#064E35]">Subscription Interest</p>
                      <select value={subscriptionPref} onChange={(e) => setSubscriptionPref(e.target.value)} className="input w-full text-sm">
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
                </>
                )}
              </Section>
              )}

              {/* Seasonal Produces & Health Guidance Selection (Steps 4, 5, 6) */}
              {(wizardStep === 4 || wizardStep === 5 || wizardStep === 6) && (
              <>
              <div className="mt-10 rounded-3xl border border-gold-400/30 bg-gradient-to-r from-emerald-950 via-[#0e3321] to-[#071f14] p-5 text-white shadow-soft">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                      <HeartPulse className="h-3.5 w-3.5" /> Seasonal Health &amp; Botanical Guidance
                    </span>
                    <h2 className="mt-2 font-display text-lg sm:text-xl font-bold text-white">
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

              {/* Category Filter Pills (synced with Steps 4, 5, 6) */}
              <div className="mt-8 mb-2 flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'vegetable', label: 'Vegetables', step: 4 },
                    { id: 'fruit', label: 'Fruits', step: 5 },
                    { id: 'milk', label: 'Milk & Dairy', step: 6 },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSurveyCategoryFilter(cat.id);
                      goToWizardStep(cat.step);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all border ${
                      wizardStep === cat.step
                        ? 'bg-emerald-950 text-white border-emerald-950 shadow-sm'
                        : 'bg-white text-ink-700 border-ink-200 hover:bg-emerald-50 hover:border-emerald-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={prefillDailyStaples}
                  className="ml-auto rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-colors"
                >
                  ✨ Pre-fill Daily Staples
                </button>
              </div>
              </>
              )}

              {/* Vegetables */}
              {wizardStep === 4 && (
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
              )}

              {/* Fruits */}
              {wizardStep === 5 && (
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
              )}

              {/* Milk */}
              {wizardStep === 6 && (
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
              )}

              {/* Notes + Additional Requirements (Step 13) */}
              {wizardStep === 13 && (
              <Section
                step="13"
                title="Additional Requirements"
                desc="Optional notes about preferences, packaging, or delivery instructions."
              >
                <Field label="Notes" className="sm:col-span-2">
                  <div className="space-y-2">
                    <select
                      aria-label="Quick Notes Preset"
                      value={
                        ['NA', 'PACK SPINACH SEPARATELY', 'PREFER UNRIPE BANANAS', 'CALL ON ARRIVAL'].includes(
                          info.notes.trim().toUpperCase()
                        )
                          ? info.notes.trim().toUpperCase()
                          : 'CUSTOM'
                      }
                      onChange={(e) => {
                        if (e.target.value !== 'CUSTOM') {
                          updateInfo('notes', e.target.value);
                        }
                      }}
                      className="input-field text-xs font-bold"
                    >
                      <option value="NA">NA (Default – No extra notes)</option>
                      <option value="PACK SPINACH SEPARATELY">PACK SPINACH SEPARATELY</option>
                      <option value="PREFER UNRIPE BANANAS">PREFER UNRIPE BANANAS</option>
                      <option value="CALL ON ARRIVAL">CALL ON ARRIVAL</option>
                      <option value="CUSTOM">Custom Note (Type below)</option>
                    </select>
                    <textarea
                      rows={3}
                      className="input-field resize-y uppercase"
                      value={info.notes}
                      onChange={(e) => {
                        // Allow only Unicode letters/marks, digits, spaces, and . / - ; convert Latin to UPPERCASE
                        const cleaned = e.target.value
                          .replace(/[^\p{L}\p{M}0-9\s./-]/gu, '')
                          .replace(/[a-z]+/g, (m) => m.toUpperCase());
                        updateInfo('notes', cleaned);
                      }}
                      onBlur={() => {
                        const t = info.notes.trim();
                        // Reject only-punctuation or meaningless repeated-letter gibberish (e.g. AAAA)
                        if (!t || /^[^a-zA-Z0-9\p{L}]+$/u.test(t) || /^([A-Z])\1{3,}$/.test(t)) {
                          updateInfo('notes', 'NA');
                        }
                      }}
                      placeholder="NA (or type note using letters, numbers, . / -)"
                    />
                  </div>
                </Field>
              </Section>
              )}

              {/* Step 14 — Review & Submit */}
              {wizardStep === 14 && (
                <Section
                  step="14"
                  title="Review & Submit"
                  desc="Review your responses across all sections. Click Edit on any section to update before submitting."
                >
                  <div className="sm:col-span-2 grid gap-3 sm:grid-cols-2">
                    {[
                      { step: 1, title: '1. Personal Info & Family', value: `${info.customer_name || 'Not entered'} · ${info.family_members} members · ${info.postal_code || 'No PIN'}` },
                      { step: 2, title: '2. Kitchen Lifestyle', value: `${lifestyles.length ? lifestyles.join(', ') : 'Vegetarian'}` },
                      { step: 3, title: '3. Kitchen Challenges', value: `${kitchenChallenges.length} selected` },
                      { step: 4, title: '4. Vegetables', value: `${grouped.vegetable.filter((p) => Boolean(selections[p.id]?.quantity)).length} selected` },
                      { step: 5, title: '5. Fruits', value: `${grouped.fruit.filter((p) => Boolean(selections[p.id]?.quantity)).length} selected` },
                      { step: 6, title: '6. Dairy & Essentials', value: `${grouped.milk.filter((p) => Boolean(selections[p.id]?.quantity)).length} selected` },
                      { step: 7, title: '7. Fresh-Cut & Prep', value: `${freshCutPrep.join(', ') || 'Whole Only'}` },
                      { step: 8, title: '8. Recipe-Ready Kits', value: `${recipeInterests.length ? recipeInterests.join(', ') : 'None selected'}` },
                      { step: 9, title: '9. Pack Size & Serving', value: `${packSizePref} · ${servingSizePref} serving` },
                      { step: 10, title: '10. Festival & Guest Planning', value: `${allFestivals ? 'All Festivals' : `${festivals.length} festivals`} · ${guestVisits} guests/mo` },
                      { step: 11, title: '11. Delivery Preferences', value: `${morningSlotPref} · ${doorstepDropPref}` },
                      { step: 12, title: '12. Subscription & Budget', value: `${subscriptionPref} · ₹${monthlyBudget.toLocaleString('en-IN')}/mo` },
                      { step: 13, title: '13. Additional Requirements', value: info.notes ? info.notes : 'None' },
                    ].map((row) => (
                      <div key={row.step} className="flex items-start justify-between gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-3.5">
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#064E35]">{row.title}</p>
                          <p className="mt-0.5 text-xs text-ink-600 truncate">{row.value}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToWizardStep(row.step)}
                          className="shrink-0 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-[#064E35] hover:bg-emerald-50"
                        >
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {errors.selections && (
                <p className="mb-4 rounded-2xl bg-red-50 p-4 text-sm text-red-700" role="alert">
                  {errors.selections}
                </p>
              )}

              {submitting && (
                <div className="mt-4">
                  <SubmissionLoadingState message="Preparing your household preferences..." />
                </div>
              )}

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-3.5 shadow-soft">
                  <p className="text-sm text-ink-600">
                    <span className="font-bold text-ink-900">{selectedCount}</span> product{selectedCount === 1 ? '' : 's'} selected
                    <span className="hidden sm:inline ml-2 text-xs text-emerald-700 font-semibold">
                      · Budget: ₹{monthlyBudget.toLocaleString('en-IN')}/mo
                    </span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={wizardStep <= 1}
                      onClick={() => goToWizardStep(wizardStep - 1)}
                      className="rounded-lg border border-ink-200 px-3 py-1 text-xs font-bold text-ink-700 disabled:opacity-40 hover:bg-ink-50"
                    >
                      ← Back
                    </button>
                    {wizardStep < 14 ? (
                      <button
                        type="button"
                        onClick={() => goToWizardStep(wizardStep + 1)}
                        className="rounded-lg bg-[#064E35] px-3.5 py-1 text-xs font-bold text-white hover:bg-emerald-900"
                      >
                        Next Step →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowReview(true)}
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-[#064E35] hover:bg-emerald-100 transition-colors"
                      >
                        Review Before Submitting
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#064E35] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-900 disabled:opacity-60 transition-colors"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting…</>
                      ) : (
                        <><Send className="h-3.5 w-3.5" /> Submit survey</>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* Final Review Modal */}
          {showReview && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
              <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-ink-100 pb-3">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#064E35]">
                      Review Your Survey Before Final Submission
                    </h3>
                    <p className="text-xs text-ink-500">
                      Double-check your answers below, or click Edit / Close to make changes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReview(false)}
                    className="rounded-lg px-2.5 py-1 text-xs font-bold text-ink-500 hover:bg-ink-100"
                  >
                    Edit / Close
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-stone-50 p-3 border border-ink-100">
                    <p className="font-bold text-[#064E35]">01. Customer &amp; Family</p>
                    <p className="mt-1 text-ink-700">{info.customer_name || 'Not entered'} · {info.mobile || 'No mobile'}</p>
                    <p className="text-ink-500">Adults: {householdProfile.adults}, Children: {householdProfile.children}, Teens: {householdProfile.teens}, Elders: {householdProfile.elders}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3 border border-ink-100">
                    <p className="font-bold text-[#064E35]">02–03. Lifestyle &amp; Challenges</p>
                    <p className="mt-1 text-ink-700">{lifestyles.join(', ') || 'None selected'}</p>
                    <p className="text-ink-500">{kitchenChallenges.length} challenge(s) selected</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3 border border-ink-100">
                    <p className="font-bold text-[#064E35]">04–06. Produce &amp; Dairy</p>
                    <p className="mt-1 text-ink-700">{selectedCount} product(s) selected</p>
                    <p className="text-ink-500">Prep: {info.cut_veg_option}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3 border border-ink-100">
                    <p className="font-bold text-[#064E35]">07–09. Recipes &amp; Pack Size</p>
                    <p className="mt-1 text-ink-700">{recipeInterests.join(', ') || 'No cuisine preference'}</p>
                    <p className="text-ink-500">Pack: {packSizePref} · Serve: {servingSizePref}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3 border border-ink-100 sm:col-span-2">
                    <p className="font-bold text-[#064E35]">10–12. Delivery, Plan &amp; Budget</p>
                    <p className="mt-1 text-ink-700">
                      Slot: {morningSlotPref} ({doorstepDropPref}) · Plan: {subscriptionPref} · Budget: ₹{monthlyBudget.toLocaleString('en-IN')}/mo
                    </p>
                  </div>
                </div>
                <div className="flex justify-end gap-2 border-t border-ink-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowReview(false)}
                    className="rounded-xl border border-ink-200 px-4 py-2 text-xs font-bold text-ink-700"
                  >
                    Back to Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowReview(false);
                      const form = document.querySelector('form');
                      form?.requestSubmit();
                    }}
                    className="btn-primary px-5 py-2 text-xs"
                  >
                    Confirm &amp; Submit Survey
                  </button>
                </div>
              </div>
            </div>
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
    <section className="mt-6 first:mt-0">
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

      <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 items-start">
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
              className={`card-3d flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                active
                  ? 'border-emerald-600 shadow-md ring-1 ring-emerald-500/40'
                  : 'border-ink-100 hover:border-emerald-300'
              }`}
            >
              <div>
                <div
                  className="relative h-28 sm:h-32 w-full overflow-hidden bg-ink-100 cursor-pointer group"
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
                      className="h-8 w-10 sm:h-9 sm:w-14 border-x border-ink-200 text-center text-xs sm:text-sm font-semibold text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-200"
                      value={qty}
                      placeholder="0"
                      onChange={(e) => onQty(p.id, e.target.value)}
                      aria-label={`${p.name} quantity in ${p.unit}`}
                    />
                    <button
                      type="button"
                      onClick={() => onStep(p.id, 0.5)}
                      className="flex h-8 w-7 sm:h-9 sm:w-9 items-center justify-center text-ink-600 hover:bg-ink-50 rounded-r-lg"
                      aria-label={`Increase ${p.name} quantity`}
                    >
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-ink-600 shrink-0">
                    {p.unit === 'dozen' ? 'doz / pcs' : p.unit}
                  </span>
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
