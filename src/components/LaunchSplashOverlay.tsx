import { useState } from 'react';
import { ArrowRight, Leaf, MapPin, Recycle, Scale, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';
import { Logo } from '@/components/Logo';
import { ThreeLaunchCanvas } from '@/components/ThreeLaunchCanvas';

interface LaunchSplashOverlayProps {
  onDismiss: () => void;
}

export function LaunchSplashOverlay({ onDismiss }: LaunchSplashOverlayProps) {
  const [closing, setClosing] = useState(false);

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
      className={`relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#032619] via-[#064E35] to-[#0A6847] text-white transition-opacity duration-300 ${
        closing ? 'opacity-0' : 'opacity-100'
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

      {/* Center Hero */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <div className="card-3d mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300/80 bg-white/95 p-2 shadow-2xl">
          <div className="scale-125">
            <Logo />
          </div>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-white/10 px-5 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-100 backdrop-blur-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-ping" />
          Launching Jan 2027 · Ahmedabad
        </span>

        <p className="mt-5 text-lg sm:text-2xl font-extrabold uppercase tracking-[0.28em] text-emerald-100 animate-pulse">
          The Wait Is Over!
        </p>

        <h1
          className="mt-2 font-display text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight leading-none animate-bounce"
          style={{ textShadow: '0 10px 30px rgba(0, 0, 0, 0.45)', animationDuration: '3.5s' }}
        >
          <span className="text-white">WE ARE </span>
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent animate-pulse">
            LIVE!
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-xl text-emerald-50/95 leading-relaxed font-medium">
          Freshness is just a click away. Discover farm-fresh vegetables, seasonal fruits &amp; official Amul dairy—delivered with love in zero-plastic breathable packs.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-amber-200">
          <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse">✨ 15% Launch Cashback</span>
          <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse">₹0 Hidden / Surge Fees</span>
          <span className="rounded-full border border-amber-300/40 bg-white/10 px-4 py-1.5 animate-pulse">🌅 6–9 AM Silent Drop</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleExplore}
            className="card-3d-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 px-8 py-4 text-base sm:text-lg font-extrabold text-[#032619] shadow-xl hover:scale-105 transition-transform"
          >
            <Sparkles className="h-5 w-5" /> Explore Website <ArrowRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleShop}
            className="card-3d-press inline-flex items-center gap-2 rounded-full border-2 border-white/35 bg-white/10 px-8 py-4 text-base sm:text-lg font-extrabold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            Shop Now <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-6 text-xs sm:text-sm font-extrabold uppercase tracking-[0.28em] text-amber-200/95">
          Fresh Choices · Happy Living · Zero-Plastic
        </p>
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
