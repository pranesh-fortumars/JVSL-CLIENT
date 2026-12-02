import { useState } from 'react';
import {
  Sparkles,
  Store,
  Award,
  BookOpen,
  Share2,
  Camera,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  HeartPulse,
  GraduationCap,
  Sofa,
  Shirt,
  Gem,
  Baby,
  Footprints,
  Palette,
  Bath,
  ArrowRight,
} from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';
import { FinanceInvestmentHub } from '@/components/FinanceInvestmentHub';

const MSME_CATEGORIES = [
  { id: 'textile', name: 'Textile & Apparel (Men & Women)', icon: Shirt, tag: 'MSME Direct' },
  { id: 'jewelry', name: 'Jewelry & Cosmetics', icon: Gem, tag: 'Verified Artisans' },
  { id: 'decor', name: 'Home Decor, Sofa & Bed', icon: Sofa, tag: 'Live Snap Enabled' },
  { id: 'paintings', name: 'Paintings & Wall Art', icon: Palette, tag: 'Startup Showcase' },
  { id: 'baby', name: 'Baby Dresses & Kids Care', icon: Baby, tag: 'Skin-Safe' },
  { id: 'footwear', name: 'Shoes & Sandals (Men & Women)', icon: Footprints, tag: 'All Sizes' },
  { id: 'bath-storage', name: 'Bathroom, Shelves & Cupboards', icon: Bath, tag: 'Home Utility' },
];

const COMMUNITY_PILLARS = [
  {
    id: 'blog-edu',
    title: 'Community Blog & Education',
    icon: GraduationCap,
    desc: 'Share verified knowledge, skill guides, and practical learnings with proof in text, photo, or video.',
    badge: 'AI + Human Evaluated',
  },
  {
    id: 'finance-inv',
    title: 'Finance & Investment Awareness',
    icon: TrendingUp,
    desc: 'Cumulative household financial literacy, savings discipline, and MSME/startup investment insights.',
    badge: '18+ PAN/Aadhaar Verified',
  },
  {
    id: 'health-curative',
    title: 'Health & Curative Awareness',
    icon: HeartPulse,
    desc: 'Holistic nutrition, Ayurvedic kitchen wisdom, and preventive wellness backed by community proof.',
    badge: 'Expert Reviewed',
  },
];

export function SuperAppHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('textile');
  const [socialTagged, setSocialTagged] = useState(false);

  return (
    <div className="pt-[calc(var(--header-h)+5rem)] pb-24 bg-gradient-to-b from-stone-50 via-emerald-50/20 to-white">
      <div className="container-page space-y-12">
        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-emerald-950 via-[#0b3521] to-[#041a0f] p-8 sm:p-12 text-white shadow-lift relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-300 border border-gold-400/40">
              <Sparkles className="h-4 w-4" /> JVLSD Super-App Ecosystem · Phase 2 Expansion
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight !text-white">
              One Super-App for MSMEs, Lifestyle, Finance &amp; Community
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Built for laptop, mobile, and tablet in web &amp; app format—connecting fresh daily essentials with a global MSME &amp; startup marketplace, AI + human-validated community knowledge, and review-to-earn rewards.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate(PATHS.order)}
                className="btn-gold px-6 py-2.5 text-xs sm:text-sm font-bold"
              >
                Order Fresh Daily <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(PATHS.account)}
                className="rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-all"
              >
                18+ KYC &amp; Finance Hub
              </button>
            </div>
          </div>
        </section>

        {/* MSME & Startup Multi-Category E-Commerce */}
        <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-100 pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800">
                <Store className="h-3.5 w-3.5" /> MSME &amp; Startup E-Commerce
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink-950">
                Explore All Lifestyle &amp; Home Categories
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-ink-600">
                Each product supports individual live snaps/pics connected directly to the item you wish to purchase.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 border border-emerald-200 shrink-0">
              <Camera className="h-4 w-4" /> Live Product Snap Ready
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MSME_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-2xl p-4 text-left border transition-all ${
                    active
                      ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-200 shadow-soft'
                      : 'border-ink-100 bg-white hover:border-brand-200 hover:bg-ink-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? 'bg-brand-700 text-white' : 'bg-ink-100 text-ink-700'}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                      {cat.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-ink-950">{cat.name}</h3>
                  <p className="mt-1 text-[11px] text-ink-500">MSME &amp; Startup Partner Catalog</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Customer Review-to-Earn & Social Media Tagging */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-gold-50/50 p-6 sm:p-8 shadow-card space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              <Award className="h-3.5 w-3.5" /> Review-to-Earn Rewards
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-950">
              Complete Required Reviews &amp; Tag Us to Earn Points
            </h3>
            <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
              Reward points against your orders are credited <strong>only when you complete the required product &amp; delivery reviews</strong> and share your experience. Tag JVLSD on your social media posts to unlock bonus community rewards!
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSocialTagged(true)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  socialTagged
                    ? 'bg-emerald-700 text-white'
                    : 'bg-ink-900 text-white hover:bg-ink-800'
                }`}
              >
                {socialTagged ? <CheckCircle2 className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                {socialTagged ? 'Social Tag Recorded (+Bonus Points)' : 'Tag @JVLSD on Social Media'}
              </button>
              <button
                type="button"
                onClick={() => navigate(PATHS.account)}
                className="text-xs font-bold text-brand-800 underline hover:text-brand-950"
              >
                Go to Order Reviews →
              </button>
            </div>
          </div>

          {/* Community Blog, Education, Finance & Health */}
          <div className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-card space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
              <BookOpen className="h-3.5 w-3.5" /> Global Community &amp; Knowledge Platform
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-950">
              Blog, Education, Finance &amp; Health Awareness
            </h3>
            <div className="space-y-3">
              {COMMUNITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.id} className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-stone-50/70 p-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-sm font-bold text-ink-950">{pillar.title}</h4>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                          {pillar.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-600">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-ink-500 flex items-center gap-1.5 pt-1">
              <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
              All community submissions with proof are evaluated by AI &amp; Human experts.
            </p>
          </div>
        </section>

        {/* Family Finance, All-Bank Investment Tracker & Paper Trading Simulator */}
        <FinanceInvestmentHub />
      </div>
    </div>
  );
}
