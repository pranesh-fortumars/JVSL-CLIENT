import { useEffect, useState } from 'react';
import {
  Leaf,
  Apple,
  Milk,
  Scissors,
  ChefHat,
  Package,
  CalendarCheck,
  ShieldCheck,
  Clock,
  Users,
  HeartHandshake,
  Truck,
  MapPin,
  CheckCircle2,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Calculator,
} from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

import { LaunchSplashOverlay } from '@/components/LaunchSplashOverlay';
import { BrandedLoadingScreen } from '@/components/BrandedLoading';
import { checkDeliveryEligibility } from '@/lib/serviceability';

const LAUNCH_PINS: Record<string, string> = {
  '380052': 'Memnagar / Gurukul — Priority Launch Zone (Free Delivery up to 5 km)',
  '380009': 'Navrangpura — Central Hub Zone (Free Delivery up to 5 km)',
  '380015': 'Satellite — Active Launch Zone',
  '380054': 'Bodakdev — Active Launch Zone',
  '380058': 'Bopal — Scheduled Launch Zone',
  '380008': 'Maninagar — Scheduled Launch Zone',
};

export function LaunchPage() {
  const [pinInput, setPinInput] = useState('380052');
  const [weeklySpend, setWeeklySpend] = useState(1200);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [introLoading, setIntroLoading] = useState(true);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIntroLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!autoScroll) return;
    const interval = setInterval(() => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 10) {
        setAutoScroll(false);
        return;
      }
      window.scrollBy({ top: 2, behavior: 'auto' });
    }, 24);
    return () => clearInterval(interval);
  }, [autoScroll]);

  const heroSlides = [
    {
      src: '/images/fresh-daily-hero.jpg',
      title: 'Farm-to-Home · 6:00 – 9:00 AM',
      sub: 'Breathable zero-plastic packs · Honest mandi-beating weights',
    },
    {
      src: '/images/about-planned-procurement.jpg',
      title: 'Direct Farm Sorting · Zero Cold-Storage',
      sub: 'Picked fresh to your exact pre-order every morning',
    },
    {
      src: '/categories/dairy-breakfast.jpg',
      title: 'Official Amul Daily Dairy & Essentials',
      sub: 'Chilled pure milk, curd & paneer delivered every morning',
    },
  ];

  useEffect(() => {
    const t = setInterval(() => {
      setActiveSlide((s) => (s + 1) % heroSlides.length);
    }, 3500);
    return () => clearInterval(t);
  }, [heroSlides.length]);

  const eligibility = checkDeliveryEligibility(pinInput);
  const pinStatus = eligibility.isAhmedabadRegular
    ? eligibility.regularZoneName
    : eligibility.isPorterEligible
    ? `5 km Free-Delivery / Porter Veg & Fruit Zone (${eligibility.porterDistanceKm} km · Est. ₹${eligibility.porterEstimatedFee})`
    : null;
  const monthlySavings = Math.round(weeklySpend * 4 * 0.15 + 4 * 35);
  return (
    <div className="relative min-h-screen bg-[#FAF8F2] text-ink-950 overflow-x-hidden">
      {introLoading && <BrandedLoadingScreen />}

      {/* Subtle Parallax Floating Produce Accents */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-20">
        <span
          className="absolute left-[4%] top-[22%] text-3xl transition-transform duration-75"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        >
          🥬
        </span>
        <span
          className="absolute right-[5%] top-[35%] text-3xl transition-transform duration-75"
          style={{ transform: `translateY(${-scrollY * 0.06}px)` }}
        >
          🍅
        </span>
        <span
          className="absolute left-[8%] bottom-[18%] text-3xl transition-transform duration-75"
          style={{ transform: `translateY(${-scrollY * 0.05}px)` }}
        >
          🥕
        </span>
        <span
          className="absolute right-[7%] bottom-[24%] text-3xl transition-transform duration-75"
          style={{ transform: `translateY(${scrollY * 0.07}px)` }}
        >
          🌿
        </span>
      </div>

      {/* Centered Round Auto-Scroll Symbol */}
      <button
        type="button"
        onClick={() => setAutoScroll((v) => !v)}
        title={autoScroll ? 'Pause Auto-Scroll' : 'Auto-Scroll Page'}
        aria-label={autoScroll ? 'Pause Auto-Scroll' : 'Auto-Scroll Page'}
        className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-white/90 text-sm font-extrabold text-[#064E35] shadow-lg backdrop-blur-md hover:scale-110 transition-all"
      >
        <span className={autoScroll ? 'animate-pulse' : 'animate-bounce'}>
          {autoScroll ? '⏸' : '↓'}
        </span>
      </button>

      <LaunchSplashOverlay onDismiss={() => navigate(PATHS.home)} />
      {/* Top Launch Banner (Light-to-medium fresh green with blended background) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF5E9] via-[#D7EED6] to-[#C2E6C0] text-[#064E35]">
        <img
          src="/images/fresh-daily-hero.jpg"
          alt="JVLSD Fresh Daily Background"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#EAF5E9]/95 via-[#D7EED6]/85 to-[#C2E6C0]/70" />
        <div className="relative container-page py-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#064E35]/15 pb-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0B6B49]">
                JVLSD-FD · Fresh Daily Direct Delivery · Franchisee of Shakhwala.com
              </p>
              <p className="mt-1 text-sm text-[#173D30]">
                Planned Kitchen. Healthier Homes. Happier Lives.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#064E35]/20 bg-white/80 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#064E35] shadow-sm">
              <Sparkles className="h-4 w-4 text-emerald-700" />
              Coming January 2027 · To Your Neighbourhood
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight text-[#064E35]">
                Your Family&apos;s Extended Hand for a{' '}
                <span className="text-[#16794B] underline decoration-amber-400/70 decoration-4 underline-offset-4">Planned Kitchen</span>
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#173D30] max-w-xl leading-relaxed">
                Fresh Food · Fresh Choices · Brighter Tomorrows —{' '}
                <span className="italic text-[#0B6B49] font-semibold">Freshness Delivers Happiness</span>
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm font-semibold text-[#173D30]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Harvested fresh every morning — zero cold-storage delays</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Breathable zero-plastic packs at ₹0 extra charge</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Transparent mandi-beating prices with ₹0 hidden or surge fees</span>
                </li>
              </ul>

              <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-200/90 border-l-4 border-l-emerald-600 bg-white/90 px-4 py-2.5 text-xs sm:text-sm text-[#173D30] shadow-soft backdrop-blur-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                  <Scissors className="h-4 w-4" />
                </span>
                <span>
                  <strong className="font-extrabold text-[#064E35]">Zero prep worries:</strong>{' '}
                  planned, sorted, cleaned, and cut for your recipe.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-[#064E35]/15 px-3.5 py-1.5 text-xs font-bold text-[#064E35]">
                  <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                  Memnagar · Gurukul &amp; Nearby Neighbourhoods
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#064E35] text-white px-3.5 py-1.5 text-xs font-extrabold">
                  ₹0 Extra Charge for Breathable Zero-Plastic Packaging
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => navigate(PATHS.survey)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#064E35] px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-900 transition-all"
                >
                  Take the Kitchen Survey <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.login)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white border border-[#064E35]/20 px-6 py-3.5 text-sm font-extrabold text-[#064E35] shadow-md hover:bg-emerald-50 transition-all"
                >
                  Sign In / Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.order)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#064E35]/25 bg-white/60 px-6 py-3.5 text-sm font-bold text-[#064E35] hover:bg-white transition-all"
                >
                  Explore Fresh Catalogue
                </button>
              </div>

              {/* 3-Stat Glassmorphic Highlight Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4">
                {[
                  { val: '15%', label: 'Launch Cashback' },
                  { val: '₹0', label: 'Hidden / Surge Fees' },
                  { val: '6–9 AM', label: 'Silent Morning Drop' },
                ].map((st) => (
                  <div key={st.label} className="rounded-2xl border border-[#064E35]/15 bg-white/75 backdrop-blur-md px-3 py-2.5 text-center shadow-2xs">
                    <div className="font-display text-lg sm:text-xl font-extrabold text-[#064E35]">{st.val}</div>
                    <div className="text-[11px] font-semibold text-[#173D30]">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative space-y-3">
              <div className="absolute -inset-3 rounded-[2rem] bg-amber-400/15 blur-2xl pointer-events-none" />
              <div className="card-3d relative overflow-hidden rounded-3xl border-2 border-white bg-white shadow-2xl">
                {/* Floating Top-Right Badge */}
                <div className="absolute right-3 top-3 z-10 rounded-2xl bg-white/95 px-3 py-1.5 shadow-md border border-amber-200">
                  <p className="text-[10px] font-extrabold text-[#064E35]">⭐ 100% Unadulterated</p>
                  <p className="text-[9px] text-ink-500">Pure Desi Farm Quality</p>
                </div>

                <img
                  src={heroSlides[activeSlide].src}
                  alt={heroSlides[activeSlide].title}
                  className="h-72 sm:h-80 w-full object-cover transition-all duration-500"
                />

                {/* Floating Bottom-Left Badge */}
                <div className="absolute left-3 bottom-14 z-10 rounded-2xl bg-white/95 px-3 py-1.5 shadow-md border border-emerald-200">
                  <p className="text-[10px] font-extrabold text-[#064E35]">🌿 Farm-fresh daily</p>
                  <p className="text-[9px] text-ink-500">Harvested &amp; packed per order</p>
                </div>

                <div className="bg-white px-4 py-3 flex items-center justify-between gap-2 border-t border-emerald-100">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#064E35] truncate">
                      {heroSlides[activeSlide].title}
                    </p>
                    <p className="text-[11px] text-ink-500 truncate">
                      {heroSlides[activeSlide].sub}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {heroSlides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          activeSlide === idx ? 'w-5 bg-[#064E35]' : 'w-2 bg-emerald-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative grid grid-cols-2 gap-2.5 text-[11px] font-bold text-[#064E35]">
                <div className="rounded-xl border border-[#064E35]/15 bg-white/85 px-3 py-2 text-center shadow-2xs backdrop-blur-sm">
                  🔒 100% OTP Protected
                </div>
                <div className="rounded-xl border border-[#064E35]/15 bg-white/85 px-3 py-2 text-center shadow-2xs backdrop-blur-sm">
                  ⏱️ 20-Min Unboxing Guarantee
                </div>
                <div className="rounded-xl border border-[#064E35]/15 bg-white/85 px-3 py-2 text-center shadow-2xs backdrop-blur-sm">
                  🥬 Morning Farm Harvest
                </div>
                <div className="rounded-xl border border-[#064E35]/15 bg-white/85 px-3 py-2 text-center shadow-2xs backdrop-blur-sm">
                  🥛 Official Amul Daily Dairy
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Category Visual Strip */}
      <section className="container-page py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Fresh Vegetables', Icon: Leaf, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            { label: 'Fresh Fruits', Icon: Apple, color: 'bg-rose-50 text-rose-700 border-rose-200' },
            { label: 'Amul Daily Dairy', Icon: Milk, color: 'bg-sky-50 text-sky-700 border-sky-200' },
            { label: 'Fresh-Cut Options', Icon: Scissors, color: 'bg-amber-50 text-amber-700 border-amber-200' },
            { label: 'Ready-to-Cook Kits', Icon: ChefHat, color: 'bg-orange-50 text-orange-700 border-orange-200' },
            { label: '250g & 500g Smart Packs', Icon: Package, color: 'bg-teal-50 text-teal-700 border-teal-200' },
          ].map((item) => (
            <div
              key={item.label}
              className={`card-3d flex flex-col items-center justify-center rounded-2xl border p-4 text-center ${item.color}`}
            >
              <item.Icon className="h-7 w-7 mb-2" />
              <span className="text-xs font-extrabold leading-snug">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Choose Your Plan + Why Families Trust JVLSD-FD */}
      <section className="container-page pb-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
          <h2 className="font-display text-xl font-extrabold text-[#064E35]">Choose Your Plan</h2>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { title: 'Daily', sub: 'Fresh Needs' },
              { title: 'Weekly', sub: 'Convenience' },
              { title: 'Fortnightly', sub: 'Flexibility' },
              { title: 'Monthly', sub: 'Best Value' },
            ].map((plan) => (
              <div key={plan.title} className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-3 text-center">
                <CalendarCheck className="mx-auto h-5 w-5 text-emerald-700 mb-1.5" />
                <p className="text-xs font-extrabold text-ink-950">{plan.title}</p>
                <p className="text-[11px] text-ink-600">{plan.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
          <h2 className="font-display text-xl font-extrabold text-[#064E35]">Why Families Trust JVLSD-FD</h2>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { title: 'Farm Fresh Quality', Icon: Leaf },
              { title: 'Safe & Hygienic', Icon: ShieldCheck },
              { title: 'Time Saving', Icon: Clock },
              { title: 'For All Age Groups', Icon: Users },
              { title: 'Supporting Local Farmers', Icon: HeartHandshake },
            ].map((trust) => (
              <div key={trust.title} className="rounded-2xl border border-ink-100 bg-stone-50/70 p-3 text-center">
                <trust.Icon className="mx-auto h-5 w-5 text-[#064E35] mb-1.5" />
                <p className="text-[11px] font-bold text-ink-800 leading-tight">{trust.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Launch Month Special + Help Us Plan Your Family's Kitchen */}
      <section className="container-page pb-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 shadow-soft flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-amber-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Launch Month Special
            </span>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-ink-950">FREE DELIVERY UP TO 5 KM*</h3>
                <p className="text-xs font-bold text-amber-800">DURING LAUNCH MONTH ONLY · Serving Memnagar, Gurukul &amp; Nearby</p>
              </div>
            </div>
            <ul className="mt-4 space-y-1 text-xs text-ink-600">
              <li>• 0–3 km: Delivery as per applicable JVLSD-FD service policy.</li>
              <li>• Beyond 5 km: Actual delivery charges via Porter or a similar delivery service provider.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-soft">
          <h3 className="font-display text-xl font-extrabold text-[#064E35]">Help Us Plan Your Family&apos;s Kitchen</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-700">
            {[
              'Vegetable Preferences',
              'Fruit Preferences',
              'Amul Dairy Requirements',
              'Cut Style Preferences',
              'Recipe Preferences',
              'Family Size & Servings',
              'Preferred Delivery Time',
              'No-Delivery / Quiet Hours',
            ].map((pt) => (
              <div key={pt} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-4">
            <span className="text-xs font-semibold text-ink-500">100% Private · OTP Protected</span>
            <button
              type="button"
              onClick={() => navigate(PATHS.survey)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#064E35] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-900 transition-colors"
            >
              Take the Kitchen Survey <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3-Step How It Works */}
      <section className="container-page pb-10">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8 shadow-soft">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#064E35] text-center">
            How JVLSD-FD Works in 3 Simple Steps
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {[
              { step: '01', title: 'Sign Up & Share Preferences', desc: 'Complete your 3-minute Household Kitchen Survey so we know your family’s exact daily & weekly needs.' },
              { step: '02', title: 'Farm-Fresh Morning Harvest', desc: 'We procure directly from local Ahmedabad growers—zero cold-storage, zero plastic, honest weights.' },
              { step: '03', title: 'Silent 6–9 AM Doorstep Drop', desc: 'Delivered in breathable eco-packs right before your morning kitchen routine begins.' },
            ].map((s) => (
              <div key={s.step} className="card-3d rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#064E35] text-xs font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-ink-950">{s.title}</h3>
                <p className="mt-1.5 text-xs text-ink-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mascot Banner + 10-Min App Comparison */}
      <section className="container-page pb-6 grid gap-5 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 card-3d overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-soft flex flex-col">
          <div className="relative h-56 sm:h-64 overflow-hidden bg-emerald-50">
            <img
              src="/images/about-planned-procurement.jpg"
              alt="JVLSD Farm-to-Home Harvest"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#064E35]/85 via-transparent to-transparent flex items-end p-5">
              <div className="text-white">
                <span className="inline-block rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#064E35]">
                  Direct Farm Harvest
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold">
                  Zero Cold-Storage. Zero Plastic.
                </h3>
              </div>
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between">
            <p className="text-xs text-ink-700 leading-relaxed">
              Every morning, our local Ahmedabad farm partners harvest to your exact pre-order—packed in breathable eco-bags with honest weights and zero hidden surcharges.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Memnagar', 'Gurukul', 'Navrangpura', 'Satellite', 'Bodakdev', 'Bopal'].map((area) => (
                <span key={area} className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-[#064E35]">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl border border-emerald-200 bg-white p-6 shadow-soft flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              Honest Pricing Promise
            </span>
            <h3 className="mt-1 font-display text-xl font-extrabold text-[#064E35]">
              JVLSD-FD vs. 10-Min Quick-Commerce Apps
            </h3>
            <div className="mt-4 space-y-2.5 text-xs">
              {[
                { label: 'Handling & Platform Fees', jvlsd: '₹0.00', other: '+₹15 to ₹25' },
                { label: 'Rain / Surge Fees', jvlsd: '₹0.00', other: '+₹15 to ₹25' },
                { label: 'Packaging Type', jvlsd: 'Breathable Zero-Plastic', other: 'Single-Use Plastic' },
                { label: 'Freshness Source', jvlsd: 'Morning Farm Harvest', other: 'Dark-Store Cold Storage' },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-3 items-center rounded-xl bg-stone-50/80 px-3 py-2.5 border border-ink-100">
                  <span className="font-semibold text-ink-800">{row.label}</span>
                  <span className="text-center font-extrabold text-emerald-700">{row.jvlsd}</span>
                  <span className="text-right text-ink-400 line-through">{row.other}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 border border-emerald-200">
            <span className="text-xs font-bold text-[#064E35]">Ready to join the Jan 2027 Launch?</span>
            <button
              type="button"
              onClick={() => navigate(PATHS.login)}
              className="rounded-xl bg-[#064E35] px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-900 transition-colors"
            >
              Sign Up Free →
            </button>
          </div>
        </div>
      </section>

      {/* Interactive PIN Checker + Monthly Savings Calculator */}
      <section className="container-page pb-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <MapPin className="h-4 w-4" /> Ahmedabad Neighbourhood Check
          </div>
          <h3 className="mt-1 font-display text-xl font-extrabold text-[#064E35]">
            Check Your PIN Code Eligibility
          </h3>
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 6-digit PIN (e.g. 380052)"
              className="input flex-1 text-sm font-mono font-bold"
            />
          </div>
          <div className={`mt-3 rounded-2xl p-3 text-xs font-semibold border ${
            pinStatus
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}>
            {pinStatus ?? (pinInput.length === 6 ? 'Ahmedabad PIN noted! Complete the survey to request priority expansion to your society.' : 'Enter a 6-digit Ahmedabad PIN code (e.g. 380052, 380009, 380015).')}
          </div>
        </div>

        <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <Calculator className="h-4 w-4" /> Monthly Savings Estimator
          </div>
          <div className="mt-1 flex items-center justify-between">
            <h3 className="font-display text-xl font-extrabold text-[#064E35]">
              Weekly Kitchen Spend: ₹{weeklySpend.toLocaleString('en-IN')}
            </h3>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-[#064E35]">
              Save ~₹{monthlySavings.toLocaleString('en-IN')}/mo
            </span>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={weeklySpend}
            onChange={(e) => setWeeklySpend(Number(e.target.value))}
            className="mt-4 w-full accent-[#064E35]"
          />
          <p className="mt-2 text-xs text-ink-600">
            Includes <strong>15% Launch Wallet Cashback</strong> + <strong>₹0 Handling/Platform/Surge fees</strong> (saving ~₹35 per order vs 10-min apps).
          </p>
        </div>
      </section>

      {/* Quick Launch FAQ */}
      <section className="container-page pb-6">
        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-xl font-extrabold text-[#064E35]">
            Quick Launch Questions
          </h3>
          <div className="mt-4 space-y-2.5">
            {[
              {
                q: 'How does 6:00 – 9:00 AM silent morning delivery work?',
                a: 'You choose your preferred 1-hour morning slot and doorstep drop style (Silent Bag Drop — No Bell, Ring Bell, or Leave with Security) during checkout or in your Kitchen Survey.',
              },
              {
                q: 'What is breathable zero-plastic packaging?',
                a: 'We pack fresh vegetables and leafy greens in reusable/breathable eco-friendly bags instead of sweating plastic pouches—at ₹0 extra charge.',
              },
              {
                q: 'Can I pause or skip my daily/weekly plan anytime?',
                a: 'Yes! There is zero lock-in. You can pause, skip, or modify quantities anytime from your Customer Hub.',
              },
            ].map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="rounded-2xl border border-ink-100 bg-stone-50/60">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs sm:text-sm font-bold text-ink-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <p className="px-4 pb-3 text-xs text-ink-600 leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standout Pre-Launch Early Bird Perks */}
      <section className="container-page pb-8">
        <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-[#EAF5E9] via-[#D7EED6] to-[#C2E6C0] p-6 sm:p-10 text-[#064E35] shadow-lift">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-block rounded-full bg-[#064E35] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Jan 2027 Early Bird Rewards
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#064E35]">
                Join Before Launch &amp; Unlock Priority Morning Slots
              </h2>
              <p className="text-xs sm:text-sm text-[#173D30] max-w-2xl leading-relaxed">
                Families who complete their Kitchen Survey and sign up early receive 15% launch wallet cashback, ₹0 delivery up to 5 km during launch month, and referral loyalty points on every continuous week.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate(PATHS.login)}
                className="rounded-2xl bg-[#064E35] px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-900 transition-all"
              >
                Create Free Account →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <footer className="border-t border-emerald-900/10 bg-[#064E35] py-6 text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-amber-300" /> +91 83-2019-7576</span>
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-amber-300" /> contact@jvlsd.in</span>
            <span className="inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5 text-amber-300" /> www.jvlsd.in</span>
          </div>
          <div className="font-bold text-emerald-200">
            Trust · Quality · Fairness — Ahmedabad | JVLSD-FD Fresh Daily Direct
          </div>
        </div>
      </footer>
    </div>
  );
}
