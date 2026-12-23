import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ShoppingBasket,
  Leaf,
  Milk,
  Apple,
  Truck,
  Sun,
  CalendarClock,
  ShieldCheck,
  Sprout,
  Star,
  Quote,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { navigate, PATHS } from '@/lib/router';
import { MascotDuoStanding, MascotLiveStanding } from '@/components/Logo';
import { KitchenEmpathyBanner } from '@/components/KitchenEmpathyBanner';
import { JourneyConnect } from '@/components/JourneyConnect';
import { RecipePortionCalculator } from '@/components/RecipePortionCalculator';
import { EmojiFeedbackChart } from '@/components/EmojiFeedbackChart';
import { CommunityStickers } from '@/components/CommunityStickers';
import { RegionalCommunityRecipeBlog } from '@/components/RegionalCommunityRecipeBlog';
import { HomeProductShowcase } from '@/components/HomeProductShowcase';
import { fetchSystemDiscountConfig, type SystemDiscountConfig } from '@/lib/firestoreService';
import { useAuth } from '@/lib/auth';

const HERO_IMG =
  'https://images.pexels.com/photos/17161099/pexels-photo-17161099.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400';
const BASKET_IMG =
  'https://images.pexels.com/photos/8422681/pexels-photo-8422681.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000';
const DAIRY_IMG =
  'https://images.pexels.com/photos/69170/pexels-photo-69170.jpeg?auto=compress&cs=tinysrgb&h=800&w=1000';

export function HomePage() {
  const { user, profile } = useAuth();
  const [featureConfig, setFeatureConfig] = useState<SystemDiscountConfig | null>(null);
  const [heroPin, setHeroPin] = useState('');
  const [heroPinMsg, setHeroPinMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchSystemDiscountConfig().then((cfg) => setFeatureConfig(cfg)).catch(() => {});
  }, []);

  return (
    <div>
      {/* Top Lifestyle Family Kitchen Banner (Full-Page Blended Banner) */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden border-b border-[#064E35]/10 bg-[#FFF9F0]">
        {/* Full-bleed background image blended smoothly into warm cream */}
        <div
          className="absolute inset-0 bg-cover bg-right lg:bg-center"
          style={{ backgroundImage: "url('/jvlsd-family-kitchen-banner.jpg')" }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FFF9F0] via-[#FFF9F0]/92 to-[#FFF9F0]/15 lg:to-transparent"
          aria-hidden
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
          <div className="mx-auto max-w-2xl space-y-5 text-center lg:mx-0 lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5E9]/95 px-3.5 py-1.5 text-xs font-bold text-[#064E35] border border-[#064E35]/20 shadow-2xs">
              JVLSD-FD · Fresh Daily Direct · Franchisee of Shakhwala.com
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#064E35] leading-[1.06]">
              More Than Groceries,
              <span className="block text-[#218C45]">A Healthier, Happier Tomorrow</span>
            </h2>
            <p className="text-base sm:text-lg text-[#0F2920] font-medium leading-relaxed">
              Because every home deserves a planned kitchen—farm-fresh vegetables, seasonal fruits &amp; official Amul dairy delivered to your doorstep with care, convenience, and trust.
            </p>
            <p className="text-sm text-[#2c3732] leading-relaxed">
              Operated by <strong>Jagatpati Vigneshwara LSD LLP</strong> across Gurukul Road, Memnagar, Vastrapur &amp; Thaltej in Ahmedabad—eliminating daily market stress, fridge overload, and single-use plastic.
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-bold text-[#064E35] pt-1">
              <span className="rounded-full bg-white/95 px-3.5 py-1.5 border border-[#064E35]/20 shadow-2xs">✓ Fresh Produce</span>
              <span className="rounded-full bg-white/95 px-3.5 py-1.5 border border-[#064E35]/20 shadow-2xs">✓ Healthy Families</span>
              <span className="rounded-full bg-white/95 px-3.5 py-1.5 border border-[#064E35]/20 shadow-2xs">✓ Stronger Communities</span>
            </div>
            <div className="pt-2">
              <span className="inline-block rounded-full bg-[#064E35] px-5 py-2 text-xs font-bold tracking-wide text-white shadow-soft">
                For Every Home Chef, Every Day
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category, Best Sellers & Fresh Savings Showcase (Single Instance) */}
      <HomeProductShowcase />

      {/* Hero */}
      <section className="relative overflow-hidden pt-6 pb-20 sm:pb-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white" />
        <div
          className="absolute -right-32 -top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-gradient-to-br from-brand-300/30 to-brand-100/10 blur-3xl animate-float"
          aria-hidden
        />
        <div
          className="absolute -left-24 top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-gold-300/25 to-gold-100/10 blur-3xl animate-float [animation-delay:3s]"
          aria-hidden
        />
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <Sprout className="h-3.5 w-3.5" /> Jagatpati Vigneshwara LSD LLP
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
              Wake up to a Planned Kitchen,
              <span className="block text-brand-700">Not a Grocery List.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              Jagatpati Vigneshwara LSD LLP (JVLSD) is a growing business house, built on Trust, Quality &amp; Fairness, established to support sustainable, health-first business ecosystems. Through our specialised consumer vertical{' '}
              <strong className="font-semibold text-ink-900">JVLSD-FD Fresh Daily</strong>, as the proud franchisee partner of <strong className="font-semibold text-ink-900">Shakhwala.com</strong>, we deliver farm-fresh vegetables &amp; fruits, and pure milk across Gurukul Road, Memnagar, Vastrapur and Thaltej. Pre-order only = Next day 0–3 km Same-day delivery; perishable only 3–10 km Same-day delivery; 10+ km activated subject to 100+ requests for that pincode &amp; apartment-complex. Everyone will earn a better, improved experience at their doorstep with less hustle.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => navigate(PATHS.order)} className="btn-primary px-6 py-3 text-base">
                <ShoppingBasket className="h-5 w-5" /> Order Fresh Daily
              </button>
              <button onClick={() => navigate(PATHS.survey)} className="btn-outline px-6 py-3 text-base">
                Take 2-Min Survey <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Immediate 6-Digit Pincode Check (Reference Design) */}
            <div className="mt-6 max-w-md rounded-2xl border border-emerald-200 bg-white/95 p-3 shadow-soft">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={heroPin}
                  onChange={(e) => {
                    setHeroPin(e.target.value.replace(/\D/g, ''));
                    setHeroPinMsg(null);
                  }}
                  placeholder="Enter 6-digit PIN (e.g. 380009)"
                  className="input flex-1 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (heroPin.length !== 6) {
                      setHeroPinMsg('Please enter a valid 6-digit Ahmedabad PIN code.');
                    } else {
                      setHeroPinMsg(`✓ Serviceable in ${heroPin}! Next-Day 8–9 AM & Same-Day Express available.`);
                    }
                  }}
                  className="btn-primary px-4 py-2.5 text-xs font-bold shrink-0"
                >
                  Check Availability
                </button>
              </div>
              {heroPinMsg && (
                <p className="mt-2 text-xs font-semibold text-emerald-800">{heroPinMsg}</p>
              )}
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                { k: '20%', v: 'Introductory offer' },
                { k: '3 km', v: 'Same-day delivery' },
                { k: '1 day', v: 'Pre-order planning' },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-2xl font-bold text-brand-700">{s.k}</dt>
                  <dd className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-500">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mascot Live Standing Hero Feature */}
          <div className="relative animate-scale-in flex flex-col items-center justify-center">
            <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-gradient-to-b from-brand-50/60 to-white/80 p-6 sm:p-8 border border-brand-100 shadow-lift">
              <MascotLiveStanding />
            </div>

            {/* Floating Trust Pills */}
            <div className="absolute -bottom-5 -left-2 sm:-left-6 w-60 rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-lift backdrop-blur-md animate-float transition-all hover:scale-105 z-20">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
                  <Leaf className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-ink-900">Farm-fresh daily</p>
                  <p className="text-[11px] text-ink-500">Harvested &amp; packed per order</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 right-2 hidden rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-lift backdrop-blur-md sm:block animate-float [animation-delay:2s] transition-all hover:scale-105 z-20">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-soft">
                  <Star className="h-5 w-5 fill-white text-white" />
                </span>
                <div>
                  <p className="text-xs font-bold text-ink-900">100% Unadulterated</p>
                  <p className="text-[11px] text-ink-500">Pure Desi Farm Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose What Suits Your Family (Reference Design) */}
      <section className="py-10 bg-[#EAF5E9]/40 border-t border-[#064E35]/10">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
              Choose What Suits Your Family
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-ink-600">
              Fresh. Flexible. As per your routine.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { title: 'Vegetables', sub: '250g | 500g', img: '/categories/fresh-vegetables.jpg' },
              { title: 'Fruits', sub: '250g | 500g', img: '/categories/fresh-fruits.jpg' },
              { title: 'Amul Dairy', sub: 'Milk | Curd | Paneer', img: '/categories/dairy-breakfast.jpg' },
              { title: 'JVLSD Bites', sub: 'Coming Soon', img: '/categories/snacks-bites.jpg' },
            ].map((c) => (
              <button
                key={c.title}
                type="button"
                onClick={() => navigate(PATHS.order)}
                className="group rounded-2xl border border-ink-100 bg-white p-4 text-left shadow-2xs hover:border-emerald-300 hover:shadow-soft transition-all"
              >
                <div className="h-24 w-full rounded-xl bg-[#f8faf9] overflow-hidden flex items-center justify-center p-2">
                  <img src={c.img} alt={c.title} className="h-full w-auto object-contain group-hover:scale-105 transition-transform" />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-ink-950">{c.title}</h3>
                <p className="text-[11px] text-ink-500">{c.sub}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step How It Works Strip (Reference Design) */}
      <section className="py-12 bg-white border-y border-ink-100">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
              Simple steps for a smoother, happier kitchen.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: '1', icon: '📋', title: 'Tell us your needs', desc: 'Take a 2-minute survey for your family’s preferences.' },
              { step: '2', icon: '🌱', title: 'We plan & source', desc: 'We procure fresh produce as per neighbourhood demand.' },
              { step: '3', icon: '🚚', title: 'We deliver', desc: 'Next-day morning 8–9 AM or same-day express to your doorstep.' },
              { step: '4', icon: '✨', title: 'You enjoy', desc: 'A stress-free, well-planned kitchen with zero-plastic packs.' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-emerald-100 bg-stone-50/70 p-5 text-center shadow-2xs hover:border-emerald-300 transition-all">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5E9] text-xl border border-[#064E35]/15 relative">
                  <span>{item.icon}</span>
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#064E35] text-white font-display text-[10px] font-extrabold">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-ink-950">{item.title}</h3>
                <p className="mt-1 text-xs text-ink-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-emerald-950">
                Help us serve you better!
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800">
                Take the quick household survey and be part of a smarter, greener neighbourhood. · 100% Private &amp; Secure
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(PATHS.survey)}
              className="btn-primary px-6 py-2.5 text-xs sm:text-sm font-bold shrink-0"
            >
              Take the 2 Minute Survey <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Intro / corporate identity */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">About JVLSD</span>
            <h2 className="section-title mt-4">
              A growing business house, built on trust &amp; freshness.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Jagatpati Vigneshwara LSD LLP is the parent organisation behind a family of
              business activities. Through <strong className="font-semibold text-ink-900">JVLSD-FD Fresh Daily</strong>,
              as a franchisee partner of <strong className="font-semibold text-ink-900">Shakhwala</strong>, we deliver
              fresh vegetables, fruits, and pure dairy essentials directly to households — keeping quality and price at the reach of everyone while eliminating food waste through planned advance procurement.
            </p>
            <p className="mt-4 text-ink-600 leading-relaxed">
              The platform is designed to grow: additional business divisions and categories
              can be introduced over time without restructuring the whole experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => navigate(PATHS.about)} className="btn-primary px-5 py-2.5">
                Learn about JVLSD <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate(PATHS.shakhwala)} className="btn-outline px-5 py-2.5">
                Explore Shakhwala
              </button>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            {[
              { icon: Leaf, title: 'Fresh produce', desc: 'Vegetables & fruits, sourced daily.' },
              { icon: Milk, title: 'Farm milk', desc: 'Pure milk delivered to your door.' },
              { icon: CalendarClock, title: 'Plan ahead', desc: 'Pre-order one day in advance.' },
              { icon: Truck, title: 'Reliable delivery', desc: 'Same-day within 3 km service area.' },
            ].map((f) => (
              <div key={f.title} className="card p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{f.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Business divisions */}
      <section className="bg-brand-950 py-20 text-white sm:py-28">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <span className="eyebrow text-gold-300">Our business divisions</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
              One parent company, a growing family of services.
            </h2>
            <p className="mt-4 text-brand-100">
              JVLSD is structured so that new business categories can be added under the
              parent brand without disrupting the customer experience.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                tag: 'Active',
                icon: ShoppingBasket,
                title: 'Shakhwala',
                desc: 'Specialized enterprise delivering fresh farm vegetables, seasonal fruits, and pure milk directly to households.',
                cta: 'Explore Shakhwala',
                path: PATHS.shakhwala,
              },
              {
                tag: 'Active',
                icon: Sun,
                title: 'JVLSD-FD Fresh Daily',
                desc: 'Advance-order & emergency same-day 3km delivery service helping households cut kitchen food waste.',
                cta: 'Order Fresh Daily',
                path: PATHS.order,
              },
              {
                tag: 'Active',
                icon: Sprout,
                title: 'JVLSD-Bites & Beyond',
                desc: 'Wholesome biscuits, artisanal khakhra, toast, and nutrient-dense roasted nuts & seeds for everyday wellness.',
                cta: 'Explore Bites',
                path: PATHS.bites,
              },
            ].map((d) => (
              <Reveal key={d.title}>
                <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-gold-400/40 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-400/10 text-gold-300 ring-1 ring-gold-400/30 transition-transform duration-300 group-hover:scale-110">
                      <d.icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        d.tag === 'Active'
                          ? 'bg-brand-400/20 text-brand-200 ring-1 ring-brand-400/40'
                          : 'bg-white/5 text-ink-300'
                      }`}
                    >
                      {d.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-gold-200">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-100">{d.desc}</p>
                  {d.cta && (
                    <button
                      onClick={() => navigate(d.path!)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 transition-all duration-200 hover:text-gold-100 hover:translate-x-1"
                    >
                      {d.cta} <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh Daily highlight with images */}
      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="grid grid-cols-2 gap-5">
            <div className="overflow-hidden rounded-3xl shadow-card">
              <img src={BASKET_IMG} alt="Basket of fresh greens at a market" className="h-64 w-full object-cover" loading="lazy" />
            </div>
            <div className="mt-10 overflow-hidden rounded-3xl shadow-card">
              <img src={DAIRY_IMG} alt="Dairy farm cows" className="h-64 w-full object-cover" loading="lazy" />
            </div>
            <div className="-mt-6 col-span-2 rounded-3xl bg-brand-700 p-6 text-white shadow-lift">
              <ShieldCheck className="h-7 w-7 text-gold-300" />
              <p className="mt-3 font-display text-lg font-bold leading-snug">
                Cleaned, weighed, sealed &amp; packed — order by order.
              </p>
              <p className="mt-1.5 text-sm text-brand-100">
                Every Fresh Daily order is prepared specifically for you, so nothing sits
                around and nothing is wasted.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">JVLSD-FD Fresh Daily</span>
            <h2 className="section-title mt-4">Two simple ways to order your fresh.</h2>
            <p className="mt-5 text-lg text-ink-600">
              Choose what fits your day — and help us plan better, reduce waste, and keep
              prices fair.
            </p>

            <div className="mt-8 space-y-4">
              <div className="card flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-900">Next-day pre-order</h3>
                  <p className="mt-1 text-sm text-ink-600">
                    Plan your kitchen a day in advance. Every product in the catalogue is
                    selectable, even if it isn't available today. Delivered tomorrow morning.
                  </p>
                </div>
              </div>
              <div className="card flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-900">Same-day order</h3>
                  <p className="mt-1 text-sm text-ink-600">
                    Need it today? Available products are shown normally; unavailable items
                    appear greyed out and can't be added to a same-day order. Within 3 km.
                  </p>
                </div>
              </div>
            </div>

            <button onClick={() => navigate(PATHS.order)} className="btn-primary mt-8 px-6 py-3 text-base">
              <ShoppingBasket className="h-5 w-5" /> Order Fresh Daily
            </button>
          </Reveal>
        </div>
      </section>

      {/* Offer banner (Full-width animated) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#FAF0D7] via-[#F5E4B8] to-[#EDD493] py-10 sm:py-14 shadow-soft">
        {/* Subtle animated background accents */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-white/20 blur-2xl animate-pulse" />
          <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-emerald-900/10 blur-2xl animate-pulse" />
          <span className="absolute right-[12%] top-4 text-xl opacity-60 animate-bounce" style={{ animationDuration: '3s' }}>✨</span>
          <span className="absolute left-[46%] bottom-3 text-lg opacity-50 animate-bounce" style={{ animationDuration: '3.8s' }}>🌿</span>
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-950/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-ink-950 animate-pulse">
                <Star className="h-3.5 w-3.5 fill-ink-950 text-ink-950" /> JVLSD-FD Standard Plan
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-950 leading-tight">
                Flat 10% Loyalty Wallet Discount
              </h2>
              <p className="text-sm sm:text-base text-ink-950/85 font-medium leading-relaxed">
                Start each month with a ₹500+ fresh produce anchor, then enjoy 10% off qualifying ₹250+ orders (up to ₹100/month) + FREE delivery within 5 km.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <div className="grid grid-cols-3 gap-2.5 flex-1">
                <div className="rounded-2xl bg-white/95 px-3 py-3 text-center shadow-sm transition-transform duration-300 hover:scale-105 animate-bounce" style={{ animationDuration: '4.2s' }}>
                  <p className="text-base sm:text-xl font-extrabold text-[#064E35]">₹500+</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-600">Monthly Anchor</p>
                </div>
                <div className="rounded-2xl bg-white/95 px-3 py-3 text-center shadow-sm transition-transform duration-300 hover:scale-105 animate-bounce" style={{ animationDuration: '4.6s' }}>
                  <p className="text-base sm:text-xl font-extrabold text-[#064E35]">10% Off</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-600">₹250+ Orders</p>
                </div>
                <div className="rounded-2xl bg-white/95 px-3 py-3 text-center shadow-sm transition-transform duration-300 hover:scale-105 animate-bounce" style={{ animationDuration: '5.0s' }}>
                  <p className="text-base sm:text-xl font-extrabold text-[#064E35]">≤ 5 km</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-600">Free Delivery</p>
                </div>
              </div>
              <button
                onClick={() => navigate(PATHS.order)}
                className="btn shrink-0 bg-ink-950 text-white hover:bg-ink-900 hover:scale-105 px-7 py-4 text-sm sm:text-base font-extrabold shadow-lift transition-all duration-300"
              >
                Order now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Corporate Philosophy & Mascot Duo */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Sparkles className="mx-auto h-10 w-10 text-brand-600" />
            <p className="mt-6 font-serif text-2xl leading-relaxed text-ink-800 sm:text-3xl">
              &ldquo;Lush, Seasonal Daily Delivery Direct.&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-brand-700">
              JVLSD-FD Fresh Daily is the franchisee of SHAKHWALA for fresh vegetables and fruit supplies.
            </p>
          </Reveal>

          {/* Standing Mascot Duo Component */}
          <div className="mt-12 max-w-2xl mx-auto">
            <Reveal delay={120}>
              <MascotDuoStanding />
            </Reveal>
          </div>

          {/* Regional Community Recipe Portion Calculator: Visible by default unless disabled in Admin */}
          {featureConfig?.recipe_portion_boxes_active !== false && (
            <div className="mt-16 max-w-6xl mx-auto">
              <Reveal delay={150}>
                <KitchenEmpathyBanner />
                <RecipePortionCalculator />
              </Reveal>
            </div>
          )}

          {/* Regional Community Recipe Video Blog: Visible by default unless disabled in Admin */}
          {featureConfig?.regional_community_blog_active !== false && (
            <div className="mt-16 max-w-6xl mx-auto">
              <Reveal delay={165}>
                <RegionalCommunityRecipeBlog />
              </Reveal>
            </div>
          )}

          {/* 1 to 10 Emoji Emotions & Kitchen Satisfaction Chart */}
          <div className="mt-16 max-w-5xl mx-auto">
            <Reveal delay={180}>
              <EmojiFeedbackChart />
            </Reveal>
          </div>

          {/* Free Creative WhatsApp Sticker Pack Gallery & Download */}
          <div className="mt-16 max-w-5xl mx-auto">
            <Reveal delay={190}>
              <CommunityStickers />
            </Reveal>
          </div>

          {/* Journey Connect Section from reference */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Reveal delay={200}>
              <JourneyConnect />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="container-page text-center">
          <Reveal>
            <Apple className="mx-auto h-10 w-10 text-brand-600" />
            <h2 className="mt-5 section-title">Ready for fresher mornings?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-600">
              Place a Fresh Daily order or take our quick household survey — it takes less
              than two minutes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => navigate(PATHS.order)} className="btn-primary px-6 py-3 text-base">
                <ShoppingBasket className="h-5 w-5" /> Order Fresh Daily
              </button>
              <button onClick={() => navigate(PATHS.contact)} className="btn-outline px-6 py-3 text-base">
                Talk to us
              </button>
            </div>
          </Reveal>

          {/* Clean White Pure Can Mascot Banner at Bottom of HomePage */}
          <div className="mt-12 max-w-3xl mx-auto rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card">
            <div className="grid sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-2 text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200">
                  JVLSD-FD FRESH DAILY
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-950 leading-tight">
                  FRESH MILK &amp; VEGETABLES <span className="text-brand-700">EVERYDAY!</span>
                </h3>
                <p className="text-xs sm:text-sm text-ink-600">
                  Pure farm milk &amp; direct-harvest vegetables delivered to your doorstep every morning.
                </p>
              </div>
              <div className="sm:col-span-5 flex justify-center">
                <img
                  src="/jvlsd-mascot-pure-can-hero.jpg"
                  alt="JVLSD Pure Can Mascot"
                  className="h-40 w-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
