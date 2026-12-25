import { useEffect, useState } from 'react';
import { ArrowRight, Leaf, MapPin, Recycle, Scale, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';
import { Logo, MascotLiveStanding } from '@/components/Logo';
import { ThreeLaunchCanvas } from '@/components/ThreeLaunchCanvas';

interface LaunchSplashOverlayProps {
  onDismiss: () => void;
}

export function LaunchSplashOverlay({ onDismiss }: LaunchSplashOverlayProps) {
  const [closing, setClosing] = useState(false);
  const [leftMascotFront, setLeftMascotFront] = useState(false);
  const [leftMascotIdx, setLeftMascotIdx] = useState(0);
  const [mascotSparkle, setMascotSparkle] = useState(false);
  const [householdCount, setHouseholdCount] = useState(980);

  useEffect(() => {
    const t = setInterval(() => {
      setLeftMascotIdx((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHouseholdCount((prev) => {
        if (prev >= 1240) {
          clearInterval(interval);
          return 1240;
        }
        return prev + 13;
      });
    }, 35);
    return () => clearInterval(interval);
  }, []);

  const triggerMascotClick = () => {
    setLeftMascotFront((prev) => !prev);
    setMascotSparkle(true);
    setTimeout(() => setMascotSparkle(false), 900);
  };

  const handleExplore = () => {
    setClosing(true);
    setTimeout(() => {
      onDismiss();
    }, 220);
  };

  const handleShop = () => {
    setClosing(true);
    setTimeout(() => {
      onDismiss();
      navigate(PATHS.order);
    }, 220);
  };

  return (
    <div
      className={`relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#032619] via-[#064E35] to-[#0A6847] text-white transition-opacity duration-300 ${closing ? 'opacity-0' : 'opacity-100'
        }`}
    >
      {/* Three.js 3D Particle & Geometric Orbs Background */}
      <ThreeLaunchCanvas />

      {/* Animated radial starburst rays */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25 animate-spin"
        style={{
          animationDuration: '45s',
          background:
            'repeating-conic-gradient(from 0deg at 50% 48%, rgba(250, 204, 21, 0.16) 0deg 8deg, transparent 8deg 20deg)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(250, 204, 21, 0.35) 0%, rgba(16, 185, 129, 0.16) 40%, transparent 72%)',
        }}
      />

      {/* Floating produce & celebration accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <span className="absolute left-[6%] top-[16%] text-4xl sm:text-6xl animate-bounce drop-shadow-lg" style={{ animationDuration: '3.1s' }}>🎈</span>
        <span className="absolute left-[14%] top-[48%] text-3xl sm:text-5xl animate-bounce drop-shadow-lg" style={{ animationDuration: '4.2s' }}>🎈</span>
        <span className="absolute left-[18%] bottom-[18%] text-3xl sm:text-4xl animate-bounce" style={{ animationDuration: '3.6s' }}>🥬</span>
        <span className="absolute right-[8%] top-[18%] text-4xl sm:text-6xl animate-bounce drop-shadow-lg" style={{ animationDuration: '3.4s' }}>🎈</span>
        <span className="absolute right-[14%] top-[52%] text-3xl sm:text-5xl animate-bounce drop-shadow-lg" style={{ animationDuration: '4.5s' }}>🎈</span>
        <span className="absolute right-[18%] bottom-[20%] text-3xl sm:text-4xl animate-bounce" style={{ animationDuration: '3.9s' }}>🍅</span>
        <span className="absolute left-[28%] top-[12%] text-2xl animate-pulse">✨</span>
        <span className="absolute right-[28%] top-[14%] text-2xl animate-pulse">✨</span>
        <span className="absolute left-[32%] bottom-[14%] text-2xl opacity-80 animate-bounce" style={{ animationDuration: '4.4s' }}>🥕</span>
        <span className="absolute right-[32%] bottom-[14%] text-2xl opacity-80 animate-bounce" style={{ animationDuration: '4.0s' }}>🌿</span>
      </div>

      {/* Top spacer */}
      <div className="relative z-10 flex items-center justify-end px-5 pt-4">
        <button
          type="button"
          onClick={handleExplore}
          className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white/90 hover:bg-white/20 transition-colors"
        >
          Skip Intro ✕
        </button>
      </div>

      {/* Center Hero with Side-by-Side Mascots */}
      <div className="relative z-10 mx-auto flex flex-col lg:flex-row w-full max-w-7xl items-center justify-center gap-6 px-4 sm:px-6 text-center">
        {/* Left 2D Mascot (click to bring forward + bouncing speech bubble + sparkle burst) */}
        <div
          onClick={triggerMascotClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerMascotClick();
            }
          }}
          aria-label="Fresh Basket Mascot - click to bring forward"
          className={`flex order-2 lg:order-1 w-64 sm:w-72 shrink-0 flex-col items-center gap-4 cursor-pointer select-none transition-all duration-300 scale-90 sm:scale-100 ${
            leftMascotFront
              ? 'relative z-40 scale-115 -translate-y-2 drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]'
              : 'relative z-20 hover:scale-105'
          }`}
        >
          <div
            className="relative z-20 rounded-full bg-amber-600 px-4 py-1.5 text-xs font-extrabold text-white shadow-md animate-bounce"
            style={{ animationDuration: '2.4s' }}
          >
            {leftMascotIdx === 0
              ? '💬 Harvested fresh at dawn, zero plastic!'
              : '💬 Speeding fresh harvest straight to your door!'}
          </div>
          <div className="relative flex items-end justify-center">
            {mascotSparkle && (
              <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                <span className="absolute -top-3 -left-3 text-lg animate-ping">✨</span>
                <span className="absolute -top-4 right-0 text-lg animate-bounce">🍃</span>
                <span className="absolute bottom-2 -left-4 text-lg animate-bounce">🌿</span>
                <span className="absolute bottom-0 -right-3 text-lg animate-ping">✨</span>
              </div>
            )}
            {leftMascotIdx === 0 ? (
              <img
                src="/images/left-2d-mascot.png"
                alt="JVLSD-FD 2D Fresh Basket Mascot"
                className="h-48 w-48 object-contain"
              />
            ) : (
              <img
                src="/jvlsd-mascot-hero.png"
                alt="Captain Fresh Boy Mascot"
                className="h-48 w-48 object-contain"
              />
            )}
          </div>
          <div className="rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#064E35] shadow-md">
            <span className="text-emerald-500 mr-1">●</span>{' '}
            {leftMascotIdx === 0 ? (
              <>Fresh Basket <span className="font-semibold text-emerald-700">• Daily Harvest Hero</span></>
            ) : (
              <>Captain Fresh <span className="font-semibold text-emerald-700">• Doorstep Delivery Hero</span></>
            )}
          </div>
        </div>

        <div className="flex order-1 lg:order-2 max-w-3xl flex-col items-center">
          <div className="card-3d mb-5 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-amber-300/80 bg-white/95 p-2 shadow-2xl">
            <div className="scale-125">
              <Logo />
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-white/10 px-5 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-100 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-ping" />
            Launching in Jan 2027 (Exact Date Soon) · Ahmedabad
          </span>

          <p className="mt-5 text-base sm:text-xl font-extrabold uppercase tracking-[0.22em] text-emerald-100 animate-pulse">
            JVLSD-FD · Fresh Daily Direct Delivery
          </p>

          <h1
            className="mt-2 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight animate-bounce"
            style={{ textShadow: '0 10px 30px rgba(0, 0, 0, 0.45)', animationDuration: '3.5s' }}
          >
            <span className="text-white">JANUARY </span>
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent animate-pulse">
              2027
            </span>
          </h1>

          <p className="mt-2 text-lg sm:text-2xl font-extrabold text-amber-200">
            A Helping Hand, Coming to Your Neighbourhood
          </p>
          <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-200">
            Delivered as Promised &amp; Expected.
          </p>

          <p className="mt-4 max-w-2xl text-base sm:text-xl text-emerald-50/95 leading-relaxed font-medium">
            Lush seasonal deliveries in your home town Ahmedabad — enjoy <strong className="text-amber-300">10% Launch Discount</strong> and more time for yourself &amp; family, with your planned kitchen at your service.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-amber-200">
            <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.45)] transition-all duration-300 cursor-default">🎁 10% Launch Discount</span>
            <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.45)] transition-all duration-300 cursor-default">🤫 Silent Drop Preference</span>
            <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse hover:scale-105 hover:shadow-[0_0_20px_rgba(251,191,36,0.45)] transition-all duration-300 cursor-default">🌅 6–9 AM Planned Kitchen</span>
          </div>

          {/* Interactive Harvest-to-Doorstep Timeline Strip */}
          <div className="mt-5 w-full max-w-2xl rounded-2xl border border-emerald-300/25 bg-black/30 p-3 backdrop-blur-md shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
              {[
                { time: '4:00 AM', label: 'Farm Pick', icon: '🌱', active: true },
                { time: '5:15 AM', label: 'Zero-Plastic Pack', icon: '📦', active: false },
                { time: '6:00 AM', label: 'Hub Dispatch', icon: '🚚', active: false },
                { time: '6:30 AM', label: 'Silent Drop', icon: '🏡', active: false, pulse: true },
              ].map((stepItem) => (
                <div
                  key={stepItem.time}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-all ${
                    stepItem.active
                      ? 'border-amber-300/50 bg-amber-400/15 text-amber-100'
                      : 'border-white/10 bg-white/5 text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  <span className={`text-base leading-none ${stepItem.pulse ? 'animate-bounce' : ''}`}>
                    {stepItem.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                      {stepItem.time}
                    </p>
                    <p className="truncate text-xs font-bold text-white">{stepItem.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Ahmedabad Demand Counter */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-950/50 px-4 py-1 text-xs font-bold text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-lime-400 animate-ping" />
            🌱 {householdCount.toLocaleString()}+ Ahmedabad Households Planned
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setClosing(true);
                setTimeout(() => {
                  onDismiss();
                  navigate(PATHS.survey);
                }, 220);
              }}
              className="card-3d-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 px-8 py-4 text-base sm:text-lg font-extrabold text-[#032619] shadow-xl hover:scale-105 transition-transform"
            >
              <Sparkles className="h-5 w-5" /> Take Kitchen Survey First <ArrowRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleExplore}
              className="card-3d-press inline-flex items-center gap-2 rounded-full border-2 border-white/35 bg-white/10 px-8 py-4 text-base sm:text-lg font-extrabold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              Explore Website <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-5 text-[11px] sm:text-xs font-semibold italic text-amber-200/90">
            *JVLSD-FD service policy is applicable for any service &amp; all distance*
          </p>
        </div>

        {/* Right Mascot (different mascot beside hero) */}
        <div className="flex order-3 lg:order-3 w-64 sm:w-72 justify-center shrink-0 scale-90">
          <MascotLiveStanding excludeCaptain activeIndex={leftMascotIdx} />
        </div>
      </div>

      {/* Horizontally Running Marquee Ticker with Crisp Vector Icons */}
      <div className="relative z-10 overflow-hidden border-t border-white/15 bg-black/30 py-3">
        <div className="flex w-max animate-[marquee_24s_linear_infinite] whitespace-nowrap text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-emerald-100">
          {[0, 1, 2].map((dup) => (
            <div key={dup} className="flex items-center gap-6 px-6">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-300" /> TRUST</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-amber-300" /> QUALITY</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><Scale className="h-4 w-4 text-amber-300" /> FAIRNESS</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><Leaf className="h-4 w-4 text-emerald-300" /> JVLSD-FD</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><Sun className="h-4 w-4 text-amber-300" /> MORNING HARVEST 6–9 AM</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-emerald-300" /> AHMEDABAD</span>
              <span className="text-amber-300/60">•</span>
              <span className="inline-flex items-center gap-1.5"><Recycle className="h-4 w-4 text-emerald-300" /> ZERO-PLASTIC</span>
              <span className="text-amber-300/60">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
