import { Check } from 'lucide-react';

interface VisualSelectionCardProps {
  label: string;
  description?: string;
  visual?: string;
  imageUrl?: string;
  selected: boolean;
  onSelect: () => void;
}

export function VisualSelectionCard({
  label,
  description,
  visual,
  imageUrl,
  selected,
  onSelect,
}: VisualSelectionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative flex flex-col items-start rounded-2xl border p-3 text-left transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/40 ${
        selected
          ? 'border-emerald-600 bg-emerald-50/90 ring-1 ring-emerald-600 shadow-sm'
          : 'border-ink-200/80 bg-white hover:border-emerald-300 hover:bg-emerald-50/30'
      }`}
    >
      <span
        className={`absolute right-3.5 top-3.5 z-10 flex h-5 w-5 items-center justify-center rounded-full border shadow-xs transition-colors ${
          selected
            ? 'border-emerald-700 bg-emerald-700 text-white'
            : 'border-ink-300 bg-white/90 text-transparent'
        }`}
      >
        <Check className="h-3 w-3 stroke-[3]" />
      </span>

      {imageUrl ? (
        <div className="mb-2.5 h-32 sm:h-36 w-full overflow-hidden rounded-xl bg-stone-100">
          <img
            src={imageUrl}
            alt={label}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : visual ? (
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
          {visual}
        </div>
      ) : null}

      <p className="pr-5 text-xs font-extrabold text-[#064E35] leading-snug">{label}</p>
      {description && (
        <p className="mt-0.5 text-[10px] text-ink-500 leading-snug">{description}</p>
      )}
    </button>
  );
}
