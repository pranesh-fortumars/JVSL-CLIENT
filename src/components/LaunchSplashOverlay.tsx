import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';
import { Logo } from '@/components/Logo';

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
        <span className="absolute left-[8%] top-[18%] text-3xl sm:text-4xl animate-bounce" style={{ animationDuration: '3.2s' }}>🎈</span>
        <span className="absolute left-[18%] bottom-[22%] text-2xl sm:text-3xl animate-bounce" style={{ animationDuration: '3.8s' }}>🥬</span>
        <span className="absolute right-[10%] top-[20%] text-3xl sm:text-4xl animate-bounce" style={{ animationDuration: '3.5s' }}>🎈</span>
        <span className="absolute right-[18%] bottom-[24%] text-2xl sm:text-3xl animate-bounce" style={{ animationDuration: '4.1s' }}>🍅</span>
        <span className="absolute left-[32%] top-[14%] text-xl opacity-75">✨</span>
        <span className="absolute right-[32%] bottom-[18%] text-xl opacity-75">🌿</span>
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
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <div className="mb-5 rounded-3xl border-2 border-amber-300/60 bg-white/95 px-5 py-3 shadow-2xl">
          <Logo />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-100 backdrop-blur-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-ping" />
          Launching Jan 2027 · Ahmedabad
        </span>

        <p className="mt-5 text-base sm:text-xl font-extrabold uppercase tracking-[0.25em] text-emerald-100">
          The Wait Is Over!
        </p>

        <h1 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none drop-shadow-lg">
          <span className="text-white">WE ARE </span>
          <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
            LIVE!
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg text-emerald-50/95 leading-relaxed font-medium">
          Freshness is just a click away. Discover farm-fresh vegetables, seasonal fruits &amp; official Amul dairy—delivered with love in zero-plastic breathable packs.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-amber-200">
          <span className="rounded-full border border-amber-300/30 bg-white/10 px-3.5 py-1">✨ 15% Launch Cashback</span>
          <span className="rounded-full border border-amber-300/30 bg-white/10 px-3.5 py-1">₹0 Hidden / Surge Fees</span>
          <span className="rounded-full border border-amber-300/30 bg-white/10 px-3.5 py-1">🌅 6–9 AM Silent Drop</span>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 px-7 py-3.5 text-sm font-extrabold text-[#032619] shadow-lg hover:scale-105 transition-transform"
          >
            <Sparkles className="h-4 w-4" /> Explore Website <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleShop}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            Shop Now <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.25em] text-amber-200/90">
          Fresh Choices · Happy Living · Zero-Plastic
        </p>
      </div>

      {/* Bottom Ticker */}
      <div className="relative z-10 border-t border-white/15 bg-black/25 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-100/90">
        TRUST · QUALITY · FAIRNESS · JVLSD-FD · MORNING HARVEST 6–9 AM · AHMEDABAD
      </div>
    </div>
  );
}
