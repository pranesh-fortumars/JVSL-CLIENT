import React from 'react';

export type AnimalMood = 'angry' | 'frustrated' | 'worried' | 'curious' | 'calm' | 'happy' | 'excited' | 'hug';

interface AnimalMoodProgressProps {
  /** 0 to 100 */
  percent: number;
  title: string;
  subtitle: string;
  badgeText?: string;
  mode: 'wallet' | 'survey';
}

function getWalletMood(percent: number): { mood: AnimalMood; label: string; barColor: string; bgTone: string } {
  if (percent < 25) {
    return { mood: 'angry', label: 'Below ₹500 Min!', barColor: 'bg-rose-500', bgTone: 'border-rose-200 bg-rose-50/70 text-rose-950' };
  }
  if (percent < 50) {
    return { mood: 'worried', label: 'Getting Low', barColor: 'bg-amber-500', bgTone: 'border-amber-200 bg-amber-50/70 text-amber-950' };
  }
  if (percent < 80) {
    return { mood: 'calm', label: 'Healthy Balance', barColor: 'bg-emerald-500', bgTone: 'border-emerald-200 bg-emerald-50/70 text-emerald-950' };
  }
  return { mood: 'excited', label: 'Max Happiness!', barColor: 'bg-emerald-600', bgTone: 'border-emerald-300 bg-emerald-50 text-emerald-950' };
}

function getSurveyMood(percent: number): { mood: AnimalMood; label: string; barColor: string; bgTone: string } {
  if (percent < 20) {
    return { mood: 'curious', label: 'Just Started', barColor: 'bg-emerald-500', bgTone: 'border-emerald-200 bg-emerald-50/60 text-[#064E35]' };
  }
  if (percent < 50) {
    return { mood: 'curious', label: 'Exploring...', barColor: 'bg-amber-500', bgTone: 'border-amber-200 bg-amber-50/70 text-amber-950' };
  }
  if (percent < 90) {
    return { mood: 'happy', label: 'Almost There!', barColor: 'bg-emerald-500', bgTone: 'border-emerald-200 bg-emerald-50/70 text-emerald-950' };
  }
  return { mood: 'hug', label: 'Big Hug! Complete', barColor: 'bg-emerald-600', bgTone: 'border-emerald-300 bg-emerald-50 text-emerald-950' };
}

function BearMascotSVG({ mood }: { mood: AnimalMood }) {
  const isAngry = mood === 'angry' || mood === 'frustrated';
  const isHappy = mood === 'happy' || mood === 'excited' || mood === 'hug';
  const isWorried = mood === 'worried';

  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0 drop-shadow-xs" aria-hidden="true">
      <circle cx="16" cy="18" r="8" fill="#C68B59" stroke="#5C3A21" strokeWidth="2" />
      <circle cx="16" cy="18" r="4" fill="#F3D5B5" />
      <circle cx="48" cy="18" r="8" fill="#C68B59" stroke="#5C3A21" strokeWidth="2" />
      <circle cx="48" cy="18" r="4" fill="#F3D5B5" />
      <circle cx="32" cy="34" r="20" fill="#D49B6A" stroke="#5C3A21" strokeWidth="2" />
      <ellipse cx="32" cy="39" rx="9" ry="7" fill="#F6E2CE" />
      <ellipse cx="32" cy="36" rx="3.5" ry="2.5" fill="#4A2E1B" />
      {(isHappy || mood === 'calm') && (
        <>
          <circle cx="19" cy="37" r="3" fill="#F48FB1" opacity="0.6" />
          <circle cx="45" cy="37" r="3" fill="#F48FB1" opacity="0.6" />
        </>
      )}
      {isAngry ? (
        <>
          <line x1="20" y1="25" x2="27" y2="28" stroke="#4A2E1B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="25" x2="37" y2="28" stroke="#4A2E1B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="30" r="2.2" fill="#2D1B0E" />
          <circle cx="40" cy="30" r="2.2" fill="#2D1B0E" />
        </>
      ) : isWorried ? (
        <>
          <line x1="20" y1="27" x2="26" y2="25" stroke="#4A2E1B" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="27" x2="38" y2="25" stroke="#4A2E1B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="30" r="2.3" fill="#2D1B0E" />
          <circle cx="40" cy="30" r="2.3" fill="#2D1B0E" />
        </>
      ) : isHappy ? (
        <>
          <path d="M21 30 Q24 26 27 30" fill="none" stroke="#2D1B0E" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M37 30 Q40 26 43 30" fill="none" stroke="#2D1B0E" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="24" cy="30" r="2.4" fill="#2D1B0E" />
          <circle cx="40" cy="30" r="2.4" fill="#2D1B0E" />
        </>
      )}
      {isAngry ? (
        <path d="M27 43 Q32 39 37 43" fill="none" stroke="#4A2E1B" strokeWidth="2" strokeLinecap="round" />
      ) : isWorried ? (
        <path d="M28 42 Q32 40 36 42" fill="none" stroke="#4A2E1B" strokeWidth="2" strokeLinecap="round" />
      ) : isHappy ? (
        <path d="M26 40 Q32 46 38 40" fill="none" stroke="#4A2E1B" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M29 41 Q32 43 35 41" fill="none" stroke="#4A2E1B" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

function SealEmotionSVG({ mood }: { mood: AnimalMood }) {
  const isAngry = mood === 'angry' || mood === 'frustrated';
  const isHappy = mood === 'happy' || mood === 'excited' || mood === 'hug';
  const isWorried = mood === 'worried';
  const isCurious = mood === 'curious';

  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0 drop-shadow-xs" aria-hidden="true">
      {/* Outer Gold & Forest-Green JVLSD Seal Ring */}
      <circle cx="32" cy="32" r="30" fill="#064E35" stroke="#C9A227" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.85" />

      {/* Warm Ivory Seal Face */}
      <circle cx="32" cy="32" r="20" fill="#FFFDF5" stroke="#C9A227" strokeWidth="1.5" />

      {/* Blush */}
      {(isHappy || mood === 'calm') && (
        <>
          <circle cx="21" cy="35" r="2.8" fill="#F48FB1" opacity="0.5" />
          <circle cx="43" cy="35" r="2.8" fill="#F48FB1" opacity="0.5" />
        </>
      )}

      {/* Eyes & Eyebrows */}
      {isAngry ? (
        <>
          <line x1="21" y1="25" x2="28" y2="28" stroke="#064E35" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="43" y1="25" x2="36" y2="28" stroke="#064E35" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24.5" cy="30" r="2.1" fill="#064E35" />
          <circle cx="39.5" cy="30" r="2.1" fill="#064E35" />
        </>
      ) : isWorried ? (
        <>
          <line x1="21" y1="27" x2="27" y2="25" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
          <line x1="43" y1="27" x2="37" y2="25" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24.5" cy="30" r="2.2" fill="#064E35" />
          <circle cx="39.5" cy="30" r="2.2" fill="#064E35" />
        </>
      ) : isCurious ? (
        <>
          <path d="M21 26 Q24.5 23 28 26" fill="none" stroke="#064E35" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24.5" cy="30" r="2.2" fill="#064E35" />
          <circle cx="39.5" cy="30" r="2.2" fill="#064E35" />
        </>
      ) : isHappy ? (
        <>
          <path d="M21 30 Q24.5 26 28 30" fill="none" stroke="#064E35" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M36 30 Q39.5 26 43 30" fill="none" stroke="#064E35" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M21 30 Q24.5 32.5 28 30" fill="none" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
          <path d="M36 30 Q39.5 32.5 43 30" fill="none" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* Mouth */}
      {isAngry ? (
        <path d="M26 41 Q32 37 38 41" fill="none" stroke="#064E35" strokeWidth="2.1" strokeLinecap="round" />
      ) : isWorried ? (
        <path d="M27 40 Q32 38 37 40" fill="none" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
      ) : isHappy ? (
        <path d="M25 37 Q32 44 39 37" fill="none" stroke="#064E35" strokeWidth="2.3" strokeLinecap="round" />
      ) : (
        <path d="M28 38 Q32 41 36 38" fill="none" stroke="#064E35" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Gold Sparkles / Anger Accent */}
      {mood === 'hug' && (
        <>
          <text x="5" y="15" fontSize="10">💛</text>
          <text x="49" y="15" fontSize="10">🙏</text>
        </>
      )}
      {mood === 'excited' && (
        <>
          <text x="5" y="14" fontSize="10">✨</text>
          <text x="49" y="14" fontSize="10">✨</text>
        </>
      )}
      {mood === 'angry' && (
        <text x="48" y="15" fontSize="10">💢</text>
      )}
    </svg>
  );
}

export const AnimalMoodProgress: React.FC<AnimalMoodProgressProps> = ({
  percent,
  title,
  subtitle,
  badgeText,
  mode,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const state = mode === 'wallet' ? getWalletMood(clamped) : getSurveyMood(clamped);

  return (
    <div className={`rounded-2xl border p-3.5 shadow-xs transition-all ${state.bgTone}`}>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <SealEmotionSVG mood={state.mood} />
          <BearMascotSVG mood={state.mood} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold tracking-tight">{title}</span>
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold border border-black/5">
              {badgeText ?? state.label}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] opacity-85 leading-snug">{subtitle}</p>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/80 border border-black/5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${state.barColor}`}
              style={{ width: `${clamped}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
