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
} from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

export function LaunchPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F2] text-ink-950">
      {/* Top Launch Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064E35] via-[#0B6B49] to-[#138057] text-white">
        <div className="container-page py-10 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-200">
                JVLSD-FD · Fresh Daily Direct · Franchisee of Shakhwala.com
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                Planned Kitchen. Healthier Homes. Happier Lives.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/40 bg-amber-400/20 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-amber-200 shadow-sm">
              <Sparkles className="h-4 w-4 text-amber-300" />
              Coming January 2027 · To Your Neighbourhood
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                Your Family&apos;s Extended Hand for a Planned Kitchen
              </h1>
              <p className="text-base sm:text-lg font-medium text-emerald-100">
                Fresh Food · Fresh Choices · Brighter Tomorrows — <span className="italic text-amber-200">Freshness Delivers Happiness</span>
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold">
                  <MapPin className="h-3.5 w-3.5 text-amber-300" />
                  Memnagar · Gurukul &amp; Nearby Neighbourhoods
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 text-[#064E35] px-3.5 py-1.5 text-xs font-extrabold">
                  ₹0 Extra Charge for Breathable Zero-Plastic Packaging
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => navigate(PATHS.survey)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-[#064E35] shadow-md hover:bg-amber-300 transition-all"
                >
                  Take the Kitchen Survey <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.login)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#064E35] shadow-md hover:bg-emerald-50 transition-all"
                >
                  Sign In / Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.order)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
                >
                  Explore Fresh Catalogue
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-3d overflow-hidden rounded-3xl border-4 border-white/20 bg-white/10 shadow-2xl">
                <img
                  src="/images/fresh-daily-hero.jpg"
                  alt="JVLSD Fresh Daily Direct Delivery"
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Category Visual Strip */}
      <section className="container-page py-10">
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
      <section className="container-page pb-10 grid gap-6 lg:grid-cols-2">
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
      <section className="container-page pb-14 grid gap-6 lg:grid-cols-2">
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
