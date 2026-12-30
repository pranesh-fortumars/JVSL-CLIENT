import { useEffect, useState } from 'react';
import { Menu, X, ShoppingBasket, Phone, UserRound, Shield } from 'lucide-react';
import { Wordmark } from './Logo';
import { navigate, useRoute, PATHS, type Route } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { OnboardingTimelineBanner } from './OnboardingTimelineBanner';

const NAV: { label: string; route: Route['name']; path: string; highlight?: boolean }[] = [
  { label: 'Home', route: 'home', path: PATHS.home },
  { label: 'About JVLSD', route: 'about', path: PATHS.about },
  { label: 'Shakhwala', route: 'shakhwala', path: PATHS.shakhwala },
  { label: 'Fresh Daily', route: 'fresh-daily', path: PATHS.freshDaily },
  { label: 'Scan & Save 20%', route: 'scan', path: PATHS.scan, highlight: true },
  { label: 'Bites (Coming Soon)', route: 'bites', path: PATHS.bites },
  { label: 'Survey', route: 'survey', path: PATHS.survey },
  { label: 'Order Now', route: 'order', path: PATHS.order },
  { label: 'Contact', route: 'contact', path: PATHS.contact },
];

export function Navbar() {
  const route = useRoute();
  const { user, profile } = useAuth();
  const isStaffOrSuper = profile?.role === 'admin' || profile?.role === 'superadmin';

  // If user is admin/superadmin, clicking account goes directly to the Admin Dashboard
  const accountPath = user ? (isStaffOrSuper ? PATHS.admin : PATHS.account) : PATHS.login;
  const accountLabel = user ? (isStaffOrSuper ? 'Admin Dashboard' : 'My account') : 'Sign in';
  const accountActive = route.name === 'account' || route.name === 'admin' || route.name === 'login';
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  const go = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9F0]/95 backdrop-blur-md border-b border-[#064E35]/10 shadow-soft'
          : 'bg-[#FFF9F0]/90 backdrop-blur-sm border-b border-[#064E35]/5'
      }`}
    >
      {/* Top Statement Bar: Alternating Sustainability & Launch Offer */}
      <div className="bg-[#064E35] text-gold-200 text-[11px] sm:text-xs py-1 px-3 border-b border-gold-400/20">
        {bannerIndex === 0 ? (
          <div className="container-page flex items-center justify-between gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5 transition-opacity duration-300">
            <div className="flex items-center gap-1.5 text-emerald-100 font-medium">
              <span className="text-emerald-300 font-bold">🌱 Eco-Friendly Packaging:</span>
              <span>Zero-plastic approach with almost zero kitchen produce wastage.</span>
            </div>
            <div className="flex items-center gap-1.5 text-gold-300 font-semibold shrink-0">
              <span>JVLSD-FD: Authorized Franchisee Partner of Shakhwala.com</span>
            </div>
          </div>
        ) : (
          <div className="container-page flex items-center justify-between gap-2 overflow-hidden whitespace-nowrap py-0.5 text-emerald-50 font-semibold animate-fade-in">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-amber-200 shadow-xs animate-pulse">
              🎁 Launch Offer: 10% Loyalty Discount
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] sm:text-[11px] truncate">
              🚚 FREE Delivery ≤5 km (₹500+ anchor, ₹250+ next)
            </span>
            <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] sm:text-[11px] truncate">
              📍 &gt;5 km: Actual Porter Charges
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] sm:text-[11px] truncate">
              💳 Wallet: ₹1,000 + ₹200 / ₹500 / ₹1,000
            </span>
          </div>
        )}
      </div>

      {/* Onboarding & Monthly 20% Timeline Banner */}
      <OnboardingTimelineBanner />

      <nav className="container-page flex items-center justify-between" style={{ height: 'var(--header-h)' }} aria-label="Primary">
        <button
          onClick={() => go(PATHS.home)}
          className="flex items-center gap-2.5 rounded-lg"
          aria-label="JVLSD home"
        >
          <Wordmark />
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => {
            const active = route.name === item.route;
            const isOrder = item.route === 'order';
            const isHighlight = item.highlight;
            return (
              <li key={item.route}>
                <button
                  onClick={() => go(item.path)}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'text-brand-800 font-bold'
                      : isHighlight
                        ? 'bg-amber-100 text-emerald-900 border border-amber-300 shadow-2xs hover:bg-amber-200'
                        : isOrder
                          ? 'text-ink-900'
                          : 'text-ink-700 hover:text-brand-700'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {isHighlight && <span className="mr-1">✨</span>}
                  {item.label}
                  {active && !isOrder && !isHighlight && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-600" />
                  )}
                </button>
              </li>
            );
          })}
          <li
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setExploreOpen((v) => !v)}
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold text-ink-700 hover:text-brand-700 transition-colors"
            >
              <span>Explore</span>
              <span className="text-[10px] leading-none">▾</span>
            </button>
            {exploreOpen && (
              <div className="absolute left-0 top-full z-50 w-60 rounded-2xl border border-emerald-200 bg-white p-2 shadow-xl">
                {[
                  { label: '🥬 Fresh Vegetables', path: PATHS.order },
                  { label: '🍎 Fresh Fruits', path: PATHS.order },
                  { label: '🥛 Milk Basket & Dairy', path: PATHS.freshDaily },
                  { label: '🥗 Fresh-Cut & Ready-to-Cook', path: PATHS.order },
                  { label: '🧺 Kitchen Essentials', path: PATHS.order },
                  { label: '🪔 Festival & Guest Baskets', path: PATHS.order },
                ].map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => {
                      setExploreOpen(false);
                      go(cat.path);
                    }}
                    className="block w-full rounded-xl px-3 py-2 text-left text-xs font-bold text-ink-800 hover:bg-emerald-50 hover:text-[#064E35] transition-colors"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </li>
          <li>
            <button
              onClick={() => go(accountPath)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                accountActive ? 'text-brand-800' : 'text-ink-700 hover:text-brand-700'
              }`}
              aria-current={accountActive ? 'page' : undefined}
            >
              <UserRound className="h-4 w-4" /> {accountLabel}
              {!user && (
                <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                  Guest
                </span>
              )}
            </button>
          </li>
          <li className="flex items-center gap-2 ml-2">
            <button
              onClick={() => go(`${PATHS.order}?view=cart`)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-[#064E35] hover:bg-emerald-100 transition-colors"
              title="View Cart / Basket"
              aria-label="View Cart"
            >
              <ShoppingBasket className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(PATHS.order)}
              className="btn-primary px-4 py-2 whitespace-nowrap"
            >
              <ShoppingBasket className="h-4 w-4" /> Order Fresh
            </button>
          </li>
        </ul>

        <div className="lg:hidden flex items-center gap-2">
          <a
            href="tel:+910000000000"
            className="btn-ghost p-2"
            aria-label="Call JVLSD"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost p-2"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-white/95 backdrop-blur-xl shadow-lift animate-fade-in">
          <ul className="container-page flex flex-col py-4 gap-1">
            {NAV.map((item) => {
              const active = route.name === item.route;
              return (
                <li key={item.route}>
                  <button
                    onClick={() => go(item.path)}
                    className={`flex items-center w-full min-h-[48px] rounded-2xl px-4 py-3 text-left text-base font-semibold transition-all ${
                      active
                        ? 'bg-brand-50 text-brand-800 shadow-sm'
                        : 'text-ink-800 hover:bg-ink-50 active:scale-[0.99]'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <li className="pt-2">
              <button
                onClick={() => go(accountPath)}
                className="flex items-center gap-2 w-full min-h-[48px] rounded-2xl px-4 py-3 text-left text-base font-semibold text-ink-800 hover:bg-ink-50"
              >
                <UserRound className="h-5 w-5 text-brand-700" />
                {accountLabel}
              </button>
            </li>
            <li className="mt-2 pt-2 border-t border-ink-100">
              <button onClick={() => go(PATHS.order)} className="btn-primary w-full min-h-[48px] text-base">
                <ShoppingBasket className="h-5 w-5" /> Order Fresh Daily
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
