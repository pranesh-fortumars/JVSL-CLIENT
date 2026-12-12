import { useState } from 'react';
import {
  Download,
  Heart,
  Share2,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  Star,
  Smile,
  Frown,
  Meh,
} from 'lucide-react';

export type EmojiEmotionScore = {
  score: number; // 1 to 10
  emoji: string;
  name: string;
  feeling: string;
  kitchenReality: string;
  tagColor: string;
};

export const EMOJI_EMOTIONS_SCALE: EmojiEmotionScore[] = [
  {
    score: 1,
    emoji: '😫',
    name: 'Overwhelmed',
    feeling: 'Drained & Stressed',
    kitchenReality: 'Milk delayed, rotten veggies from vendor, morning chaos before office/school rush.',
    tagColor: 'bg-red-100 text-red-900 border-red-300',
  },
  {
    score: 2,
    emoji: '😣',
    name: 'Exhausted',
    feeling: 'Tedious Market Run',
    kitchenReality: 'Navigating wet streets, haggling with street stalls, carrying heavy bags up the stairs.',
    tagColor: 'bg-red-50 text-red-800 border-red-200',
  },
  {
    score: 3,
    emoji: '😕',
    name: 'Disappointed',
    feeling: 'Produce Wastage',
    kitchenReality: 'Half the coriander wilted, soggy spinach thrown in trash, money wasted again.',
    tagColor: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    score: 4,
    emoji: '😐',
    name: 'Routine / Flat',
    feeling: 'Just Managing',
    kitchenReality: 'The silent daily grind. Peeling, washing, chopping endlessly with little peace.',
    tagColor: 'bg-stone-100 text-stone-800 border-stone-200',
  },
  {
    score: 5,
    emoji: '🙂',
    name: 'Moderate',
    feeling: 'Somewhat Organized',
    kitchenReality: 'Essentials arrived, but still took 45 minutes of morning prep before cooking.',
    tagColor: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    score: 6,
    emoji: '😊',
    name: 'Comfortable',
    feeling: 'Kitchen On Track',
    kitchenReality: 'Clean milk delivered on time. Morning tea was peaceful without panic.',
    tagColor: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    score: 7,
    emoji: '😌',
    name: 'Relieved',
    feeling: 'Pre-Planned Peace',
    kitchenReality: 'Ordered yesterday, crisp farm greens at the door. Zero last-minute market rush.',
    tagColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    score: 8,
    emoji: '😃',
    name: 'Delighted',
    feeling: 'Zero Waste & Saved Money',
    kitchenReality: 'Honest weights, zero spoiled produce, wholesome food for elders & children.',
    tagColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    score: 9,
    emoji: '🥰',
    name: 'Cherished',
    feeling: 'Supported & Valued',
    kitchenReality: 'As a homemaker, mother & chef, feeling understood. JVLSD family shares the daily load.',
    tagColor: 'bg-purple-100 text-purple-900 border-purple-300',
  },
  {
    score: 10,
    emoji: '✨',
    name: 'Pure Bliss',
    feeling: 'Joyful Family Kitchen',
    kitchenReality: 'A healthy home, clean breathable packaging, smiling elders, zero plastic guilt!',
    tagColor: 'bg-gold-100 text-gold-950 border-gold-300',
  },
];

interface EmojiFeedbackChartProps {
  onScoreSelect?: (score: number) => void;
  className?: string;
}

export function EmojiFeedbackChart({
  onScoreSelect,
  className = '',
}: EmojiFeedbackChartProps) {
  const [selectedScore, setSelectedScore] = useState<number>(10);
  const [hasDownloaded, setHasDownloaded] = useState<boolean>(false);
  const [feedbackNote, setFeedbackNote] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeEmotion = EMOJI_EMOTIONS_SCALE.find((e) => e.score === selectedScore) || EMOJI_EMOTIONS_SCALE[9];

  const handleDownloadChart = () => {
    // Generate clean downloadable SVG/Canvas or image representation
    const textContent = `JVLSD KITCHEN EMOTIONS & SATISFACTION CHART (1 - 10)
To All Customers: JVLSD works together with our JVLSD family members to eliminate the real problems in our daily life.

${EMOJI_EMOTIONS_SCALE.map(
  (e) => `[Score ${e.score}/10] ${e.emoji} ${e.name} (${e.feeling})
  Kitchen Reality: ${e.kitchenReality}
`
).join('\n')}

Free for circulation & download. Powered by Jagatpati Vigneshwara LSD LLP.`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `JVLSD_Kitchen_Emotions_Chart_1to10.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setHasDownloaded(true);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onScoreSelect) {
      onScoreSelect(selectedScore);
    }
  };

  return (
    <div
      className={`rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-white via-emerald-50/20 to-amber-50/30 p-6 sm:p-10 shadow-lift ${className}`}
    >
      {/* Empathetic Family Greeting Statement */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-900 via-forest-900 to-ink-950 p-6 text-white shadow-soft">
        <div className="flex items-center gap-2 text-gold-300 text-xs font-bold uppercase tracking-widest">
          <Heart className="h-4 w-4 fill-gold-400 text-gold-400" />
          A Personal Message To Every Household Visiting JVLSD
        </div>
        <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug !text-white">
          "JVLSD works together with our JVLSD family members — helps &amp; supports to eliminate the real concern problems in our life."
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal">
          From early sunrise mornings, the rush of tiffins, caring for aged parents, the burden of peeling and chopping, to the pain of vegetable spoilage — we stand with women, homemakers, working spouses, and chefs. We understand the gap you expect someone to fill.
        </p>
      </div>

      {/* 1 - 10 Emoji Emotions Scale Interactive Bar */}
      <div className="mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-lg font-bold text-ink-950">
              Kitchen Feeling &amp; Satisfaction Scale (1 to 10)
            </h4>
            <p className="text-xs text-ink-600">
              Tap your current feeling or how JVLSD has shifted your kitchen reality:
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadChart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-800 shadow-2xs hover:bg-emerald-50 transition-all self-start sm:self-auto"
          >
            <Download className="h-3.5 w-3.5 text-emerald-700" />
            {hasDownloaded ? 'Chart Downloaded ✓' : 'Free Download For Circulation'}
          </button>
        </div>

        {/* Free Download Pack Banner */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-amber-50 p-4 border border-emerald-200">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-ink-950">
                Creative Artistic Emojis &amp; Intensity Tracker — 100% Free Digital Download
              </p>
              <p className="text-[11px] text-ink-600">
                Freely download, tag, and circulate in your WhatsApp chats, apps, emails &amp; family reviews.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadChart}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-1.5 text-xs font-bold shadow-soft transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              {hasDownloaded ? 'Sticker & Chart Pack Saved ✓' : 'Download Free Pack (.zip / text)'}
            </button>
          </div>
        </div>

        {/* Continuous Red-to-Green Intensity Spectrum Pull Slider */}
        <div className="mt-6 rounded-2xl bg-white p-4 border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-ink-800 mb-2">
            <span className="flex items-center gap-1 text-rose-700 font-extrabold">
              <Frown className="h-4 w-4" /> 1 - High Kitchen Strain / Chaos (Red)
            </span>
            <span className="flex items-center gap-1 text-amber-700 font-bold">
              <Meh className="h-4 w-4" /> 5 - Managing (Yellow)
            </span>
            <span className="flex items-center gap-1 text-emerald-800 font-black">
              <Smile className="h-4 w-4" /> 10 - Pure Kitchen Bliss &amp; Relief (Green)
            </span>
          </div>

          <div className="relative flex items-center">
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={selectedScore}
              onChange={(e) => {
                setSelectedScore(Number(e.target.value));
                setSubmitted(false);
              }}
              className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-emerald-700 shadow-inner"
              style={{
                background: 'linear-gradient(to right, #ef4444 0%, #f97316 25%, #eab308 50%, #84cc16 75%, #10b981 100%)',
              }}
              aria-label="1 to 10 Emotional Intensity Track"
            />
          </div>

          <div className="mt-2 flex justify-between text-[10px] font-mono font-bold text-ink-400 px-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <span
                key={n}
                onClick={() => setSelectedScore(n)}
                className={`cursor-pointer hover:text-ink-900 transition-colors ${
                  selectedScore === n ? 'text-emerald-900 font-black text-xs scale-125' : ''
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        {/* The 10 Emoji Buttons with Color Intensity Indicators */}
        <div className="mt-5 grid grid-cols-5 sm:grid-cols-10 gap-2">
          {EMOJI_EMOTIONS_SCALE.map((item) => {
            const isSelected = selectedScore === item.score;
            return (
              <button
                key={item.score}
                type="button"
                onClick={() => {
                  setSelectedScore(item.score);
                  setSubmitted(false);
                }}
                className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-emerald-600 bg-white shadow-lift ring-2 ring-emerald-500 scale-105'
                    : 'border-stone-200 bg-white/70 hover:bg-white hover:border-emerald-300'
                }`}
              >
                <span className="text-2xl sm:text-3xl select-none">
                  {item.emoji}
                </span>
                <span
                  className={`mt-1 text-xs font-black ${
                    isSelected ? 'text-emerald-950' : 'text-ink-600'
                  }`}
                >
                  {item.score}
                </span>
                <span className="text-[9px] text-ink-500 font-medium truncate max-w-full">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Emotion Detail Card & Interactive Feedback */}
      <div className="mt-6 rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-6 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{activeEmotion.emoji}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg text-ink-950">
                  Level {activeEmotion.score}: {activeEmotion.name}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${activeEmotion.tagColor}`}
                >
                  {activeEmotion.feeling}
                </span>
              </div>
              <p className="text-xs text-ink-700 mt-0.5 font-medium">
                <strong>Kitchen Reality:</strong> {activeEmotion.kitchenReality}
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-ink-500">Feeling Meter:</span>
            <p className="font-display font-extrabold text-2xl text-emerald-950">
              {activeEmotion.score} / 10
            </p>
          </div>
        </div>

        {/* Feedback Submission Form */}
        <form onSubmit={handleFeedbackSubmit} className="mt-4">
          {submitted ? (
            <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-300 text-xs text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>
                Thank you for sharing your heart with JVLSD. Your feeling (Level {selectedScore}/10) helps us refine morning deliveries and eliminate everyday kitchen stress for you and your family!
              </span>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-ink-800">
                Share what could make your daily kitchen life easier or any recipe kit you'd love us to prep:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={feedbackNote}
                  onChange={(e) => setFeedbackNote(e.target.value)}
                  placeholder="e.g. Please add pre-cut methi & coriander in 250g boxes..."
                  className="flex-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs text-ink-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-700 text-white px-5 py-2 text-xs font-bold hover:bg-emerald-800 shadow-soft"
                >
                  Share With JVLSD
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
