import { useState } from 'react';
import {
  Download,
  Share2,
  Sparkles,
  Heart,
  Smile,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';

export type CreativeSticker = {
  id: string;
  name: string;
  tagline: string;
  vernacular: string;
  category: 'mascot' | 'veggies' | 'wellness' | 'earth';
  imageUrl: string;
  bgGradient: string;
};

export const JVLSD_STICKER_PACK: CreativeSticker[] = [
  {
    id: 'gau-mata-suprabhat',
    name: 'Gau Mata Suprabhat',
    tagline: 'Pure Morning Blessings & Fresh A2 Milk',
    vernacular: 'શુભ સવાર • સુપ્રભાત',
    category: 'mascot',
    imageUrl: '/jvlsd-mascot-gau-mata-2d.png',
    bgGradient: 'from-amber-100 to-amber-200',
  },
  {
    id: 'milk-can-buddy',
    name: 'Milk Can Cheerful Companion',
    tagline: 'Fresh Chilled Delivery at Your Doorstep',
    vernacular: 'તાજું દૂધ આવી ગયું!',
    category: 'mascot',
    imageUrl: '/jvlsd-mascot-milk-can-2d.png',
    bgGradient: 'from-sky-100 to-blue-200',
  },
  {
    id: 'mascot-duo-standing',
    name: 'Gau Mata & Milk Can Best Friends',
    tagline: 'Lush, Seasonal Daily Delivery Direct',
    vernacular: 'જય ગૌ માતા • શુદ્ધ આહાર',
    category: 'mascot',
    imageUrl: '/jvlsd-mascot-hero.png',
    bgGradient: 'from-emerald-100 to-teal-200',
  },
  {
    id: 'sustainable-earth-smile',
    name: 'Smiling Mother Earth',
    tagline: 'Zero Single-Use Plastic Today & Always',
    vernacular: 'પ્લાસ્ટિક મુક્ત રસોડું • હસતી પૃથ્વી',
    category: 'earth',
    imageUrl: '/jvlsd-benefits-health-wallet-earth.jpg',
    bgGradient: 'from-teal-100 to-emerald-200',
  },
  {
    id: 'happy-kitchen-tomato',
    name: 'Happy Desi Tameta',
    tagline: 'Farm-Fresh Harvest With Honest Weights',
    vernacular: 'આજ રસોઈ સૉર્ટેડ છે!',
    category: 'veggies',
    imageUrl: '/jvlsd-celestial-square.jpg',
    bgGradient: 'from-rose-100 to-red-200',
  },
  {
    id: 'verified-purity-seal',
    name: 'JVLSD Seal of Authenticity',
    tagline: 'Zero Adulteration • Honest Daily Weighing',
    vernacular: '100% પ્રમાણિત શુદ્ધતા',
    category: 'wellness',
    imageUrl: '/jvlsd-verified-seal-master.jpg',
    bgGradient: 'from-gold-100 to-amber-200',
  },
];

interface CommunityStickersProps {
  className?: string;
  compact?: boolean;
}

export function CommunityStickers({
  className = '',
  compact = false,
}: CommunityStickersProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [downloaded, setDownloaded] = useState<boolean>(false);
  const [selectedSticker, setSelectedSticker] = useState<CreativeSticker | null>(
    null
  );

  const filtered =
    activeCategory === 'all'
      ? JVLSD_STICKER_PACK
      : JVLSD_STICKER_PACK.filter((s) => s.category === activeCategory);

  const handleDownloadZipPack = () => {
    // Generate text/manifest package summary and initiate download
    const manifest = `JVLSD CREATIVE STICKER PACK — FREE COMMUNITY CIRCULATION
Authorized for WhatsApp, Telegram, iMessage & Social Family Groups.
Zero Copyright Restrictions for Personal & Community Circulation.
Powered by Jagatpati Vigneshwara LSD LLP (JVLSD-FD).

INCLUDED CREATIVE STICKERS:
${JVLSD_STICKER_PACK.map(
  (s, idx) => `${idx + 1}. ${s.name} [${s.vernacular}] — "${s.tagline}"\n   Image Asset: https://jvlsd.in${s.imageUrl}`
).join('\n\n')}

INSTRUCTIONS TO ADD TO WHATSAPP:
1. Long-press any sticker or open via 'Sticker.ly' / WhatsApp Web.
2. Select 'Add to Favorites' or import as .wastickers pack.
3. Share daily greetings with your family, friends, and residential society groups!`;

    const blob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `JVLSD_Creative_Sticker_Pack_Free_Download.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      className={`rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-white via-amber-50/30 to-emerald-50/40 p-6 sm:p-10 shadow-lift ${className}`}
    >
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-gold-950 border border-gold-300">
            <Sparkles className="h-3.5 w-3.5 text-gold-700" />
            Gift From JVLSD Family · Free Digital Download
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
            Creative Emojis &amp; WhatsApp Sticker Pack
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-600 max-w-2xl">
            100% free for customer use and open circulation across WhatsApp, Telegram, and family chat groups. Share warmth, morning tea greetings, and zero-plastic cheer with your loved ones!
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadZipPack}
          className="self-start md:self-auto inline-flex items-center gap-2 rounded-2xl bg-ink-950 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lift hover:bg-ink-900 transition-all hover:scale-105 active:scale-95"
        >
          <Download className="h-4 w-4 text-gold-400" />
          <span>
            {downloaded ? 'Pack Downloaded ✓' : 'Download Complete Sticker Pack'}
          </span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-ink-700 mr-2">Filter Themes:</span>
        {[
          { id: 'all', label: 'All Stickers' },
          { id: 'mascot', label: '🐮 Gau Mata & Milk Can' },
          { id: 'veggies', label: '🍅 Farm Veggies' },
          { id: 'earth', label: '🌍 Mother Earth & Zero Plastic' },
          { id: 'wellness', label: '✨ Trust & Purity Seals' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveCategory(tab.id)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              activeCategory === tab.id
                ? 'bg-emerald-700 text-white shadow-soft'
                : 'bg-white border border-stone-200 text-ink-700 hover:bg-stone-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stickers Showcase Grid */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {filtered.map((sticker) => (
          <div
            key={sticker.id}
            onClick={() => setSelectedSticker(sticker)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 shadow-2xs transition-all duration-300 hover:border-emerald-400 hover:shadow-lift hover:-translate-y-1 text-center"
          >
            <div
              className={`relative mx-auto flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-xl bg-gradient-to-br ${sticker.bgGradient} p-2 transition-transform duration-300 group-hover:scale-105`}
            >
              <img
                src={sticker.imageUrl}
                alt={sticker.name}
                className="h-full w-full object-contain drop-shadow-md"
                loading="lazy"
              />
            </div>

            <div className="mt-2.5">
              <p className="font-display text-xs font-bold text-ink-950 truncate">
                {sticker.name}
              </p>
              <p className="text-[11px] font-bold text-emerald-800">
                {sticker.vernacular}
              </p>
              <p className="mt-0.5 text-[10px] text-ink-500 line-clamp-1">
                {sticker.tagline}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-700 group-hover:underline">
              <span>View &amp; Save</span>
            </div>
          </div>
        ))}
      </div>

      {/* Community Distribution Notice & WhatsApp Usage Tips */}
      <div className="mt-8 rounded-2xl bg-white p-5 border border-emerald-100 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-700">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="font-bold text-ink-950 text-sm">
                How To Use in WhatsApp &amp; Family Chats:
              </p>
              <p className="text-ink-600 text-[11px] mt-0.5">
                Right-click / long-tap any sticker above to save image directly to your photos. In WhatsApp, tap the sticker icon and select 'Add to Favorites' to forward to friends, family, and housing society groups.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200">
              ✓ 100% Free Distribution
            </span>
            <span className="rounded-lg bg-gold-50 px-2.5 py-1 text-[11px] font-bold text-gold-900 border border-gold-200">
              ✓ Zero Copyright Restrictions
            </span>
          </div>
        </div>
      </div>

      {/* Modal / Quick View Popup */}
      {selectedSticker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl text-center animate-fade-up">
            <button
              type="button"
              onClick={() => setSelectedSticker(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-ink-600 hover:bg-stone-200"
            >
              ✕
            </button>

            <div
              className={`mx-auto flex h-44 w-44 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedSticker.bgGradient} p-4 shadow-soft`}
            >
              <img
                src={selectedSticker.imageUrl}
                alt={selectedSticker.name}
                className="h-full w-full object-contain drop-shadow-lg"
              />
            </div>

            <h4 className="mt-4 font-display text-lg font-extrabold text-ink-950">
              {selectedSticker.name}
            </h4>
            <p className="text-sm font-bold text-emerald-800">
              {selectedSticker.vernacular}
            </p>
            <p className="mt-1 text-xs text-ink-600">{selectedSticker.tagline}</p>

            <div className="mt-6 flex flex-col gap-2">
              <a
                href={selectedSticker.imageUrl}
                download={`${selectedSticker.id}.png`}
                className="btn-primary w-full py-2.5 text-xs font-bold shadow-soft flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" /> Save Sticker Image (HD)
              </a>
              <button
                type="button"
                onClick={() => setSelectedSticker(null)}
                className="btn-ghost w-full py-2 text-xs font-semibold text-ink-600"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
