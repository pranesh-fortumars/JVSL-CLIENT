import { Check, Sparkles, Heart } from 'lucide-react';

interface JourneyConnectProps {
  className?: string;
  compact?: boolean;
  quote?: string;
}

export function JourneyConnect({
  className = '',
  compact = false,
  quote = 'To help you celebrate everyday life with purposeful farm essentials that carry a story of dignity, honest weights, and a sustainable, zero-plastic promise.',
}: JourneyConnectProps) {
  const highlights = [
    {
      title: 'Planned Morning Harvest',
      desc: 'Picked fresh to order and delivered in your preferred 6:00–9:00 AM slot.',
    },
    {
      title: 'Direct Farm-to-Home Sourcing',
      desc: 'Zero middlemen, fair farmer pricing, and full traceability.',
    },
    {
      title: 'Zero-Plastic Breathable Packaging',
      desc: 'Eco-friendly packing that keeps produce crisp and chemical-free.',
    },
    {
      title: '20-Minute Unboxing Freshness Guarantee',
      desc: 'Instant replacement or wallet refund if any item falls short.',
    },
  ];

  return (
    <section className={`overflow-hidden rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/70 p-6 sm:p-10 shadow-lift ${className}`}>
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-soft">
            <Heart className="h-4 w-4 fill-white" />
          </span>
          <span className="text-xs font-black uppercase tracking-widest text-emerald-900">
            JVLSD · Our Purpose &amp; Journey Connect
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-950 tracking-tight leading-snug">
          Our Mission
        </h3>
        <p className="mt-1.5 text-base sm:text-lg font-bold text-emerald-700">
          Farm-Fresh Harvests, Planned for Your Morning Kitchen.
        </p>
        <p className="mt-3 text-sm sm:text-base text-ink-700 leading-relaxed">
          To transform how urban households shop for daily essentials by connecting local farms directly to your doorstep—delivering zero-plastic, breathable-packed vegetables, seasonal fruits, and pure dairy every morning without cold-storage delays or food waste.
        </p>

        {/* Checkmark Highlights from reference */}
        <div className="mt-6 space-y-3.5">
          {highlights.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 text-ink-800">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ink-950 text-white shadow-xs">
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </span>
              <div>
                <p className="text-sm sm:text-base font-bold text-ink-950 leading-tight">
                  {item.title}
                </p>
                {!compact && (
                  <p className="text-xs text-ink-600 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 text-sm sm:text-base text-ink-700 font-medium">
          From everyday morning essentials to peaceful family meals, our mission is simple:
        </p>

        {/* Highlighting Mission Card (compact soft light green pill container) */}
        <div className="mt-4 rounded-2xl border border-emerald-300 bg-[#e8f5e9] p-4 sm:p-5 text-forest-950 shadow-soft">
          <p className="font-display text-sm sm:text-base font-bold leading-relaxed text-[#1b5e20] italic">
            "{quote}"
          </p>
        </div>

        {/* Heartfelt signoff from reference */}
        <div className="mt-8 pt-6 border-t border-emerald-100 text-ink-700 space-y-3">
          <p className="text-sm sm:text-base font-bold text-ink-900">
            Thank you for being part of our journey.
          </p>
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            Together, let’s make the world a little greener, healthier, and more peaceful — one mindful kitchen choice at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
