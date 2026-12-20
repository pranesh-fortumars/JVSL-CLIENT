import { useEffect, useState } from 'react';
import { Logo } from '@/components/Logo';
import { ThreeLaunchCanvas } from '@/components/ThreeLaunchCanvas';

const LOADING_MESSAGES = [
  'Bringing farm freshness closer...',
  'Preparing your fresh daily basket...',
  'Planning a happier kitchen...',
  'Almost ready for your fresh start...',
];

export function BrandedLoadingScreen({ message }: { message?: string }) {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (message) return;
    const t = setInterval(() => {
      setMsgIdx((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 1600);
    return () => clearInterval(t);
  }, [message]);

  return (
    <div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#032619] via-[#064E35] to-[#0A6847] px-6 text-center text-white"
      role="status"
      aria-live="polite"
    >
      <ThreeLaunchCanvas />
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(250, 204, 21, 0.35) 0%, rgba(16, 185, 129, 0.14) 40%, transparent 72%)',
        }}
      />

      {/* Floating produce & sparkle accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <span className="absolute left-[12%] top-[20%] text-3xl animate-bounce" style={{ animationDuration: '3.2s' }}>🥬</span>
        <span className="absolute right-[14%] top-[22%] text-3xl animate-bounce" style={{ animationDuration: '3.7s' }}>🍅</span>
        <span className="absolute left-[18%] bottom-[22%] text-3xl animate-bounce" style={{ animationDuration: '4.0s' }}>🥕</span>
        <span className="absolute right-[18%] bottom-[20%] text-3xl animate-bounce" style={{ animationDuration: '3.5s' }}>🌿</span>
        <span className="absolute left-[30%] top-[15%] text-xl animate-pulse">✨</span>
        <span className="absolute right-[30%] bottom-[16%] text-xl animate-pulse">✨</span>
      </div>

      {/* Organic Sprout & Circular Orbit SVG (Large & High-Contrast) */}
      <div className="relative z-10 flex h-48 w-48 items-center justify-center">
        <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-xl" aria-hidden="true">
          {/* Rotating outer organic gold ring */}
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#FACC15"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            opacity="0.7"
            className="origin-center animate-spin"
            style={{ animationDuration: '12s' }}
          />
          <circle cx="60" cy="60" r="42" fill="#EAF5E9" />
          {/* Soil / Seed */}
          <ellipse cx="60" cy="84" rx="14" ry="4" fill="#064E35" opacity="0.25" />
          <path d="M60 82 Q60 64 60 50" stroke="#064E35" strokeWidth="4" strokeLinecap="round" />
          {/* Left & Right Sprout Leaves */}
          <path
            d="M60 62 Q42 56 44 42 Q58 44 60 62 Z"
            fill="#218C45"
            className="origin-[60px_62px] animate-pulse"
          />
          <path
            d="M60 54 Q78 48 76 34 Q62 36 60 54 Z"
            fill="#64B747"
            className="origin-[60px_54px] animate-pulse"
          />
        </svg>
      </div>

      {/* Existing JVLSD-FD Logo Reveal */}
      <div className="mt-5 rounded-3xl border-2 border-amber-300/70 bg-white/95 px-6 py-3 shadow-2xl">
        <Logo />
      </div>

      <h2 className="relative z-10 mt-6 font-display text-2xl sm:text-4xl font-extrabold text-white drop-shadow-md animate-pulse">
        A Planned Kitchen, <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">A Happier Home</span>
      </h2>
      <p className="relative z-10 mt-2 text-sm sm:text-base font-semibold text-emerald-100 transition-opacity duration-300">
        {message ?? LOADING_MESSAGES[msgIdx]}
      </p>

      {/* Smooth Animated Progress Bar */}
      <div className="relative z-10 mt-5 h-2 w-64 sm:w-80 overflow-hidden rounded-full bg-white/15 border border-white/15">
        <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-amber-300 via-lime-300 to-emerald-300" />
      </div>

      {/* 3 Branded Trust Pills */}
      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-amber-200">
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">🌿 Farm-Fresh Harvest</span>
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">♻️ Zero-Plastic Packs</span>
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">🌅 6–9 AM Morning Drop</span>
      </div>
    </div>
  );
}

export function ProductSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-ink-100 bg-white p-3 space-y-3 animate-pulse">
          <div className="h-28 sm:h-32 w-full rounded-xl bg-emerald-50/80" />
          <div className="h-4 w-3/4 rounded bg-ink-100" />
          <div className="h-3 w-1/2 rounded bg-ink-100" />
          <div className="flex items-center justify-between pt-1">
            <div className="h-5 w-14 rounded bg-emerald-100" />
            <div className="h-8 w-20 rounded-xl bg-emerald-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SubmissionLoadingState({ message = 'Preparing your household preferences...' }: { message?: string }) {
  return (
    <div
      className="flex items-center justify-center gap-3 rounded-2xl border border-emerald-200 bg-[#EAF5E9] px-4 py-3 text-xs font-bold text-[#064E35] shadow-2xs"
      role="status"
      aria-live="polite"
    >
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#064E35]/30 border-t-[#064E35]" />
      <span>{message}</span>
    </div>
  );
}
