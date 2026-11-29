import { useState } from 'react';
import {
  BookOpen,
  Play,
  Video,
  Globe2,
  Lock,
  Sparkles,
  Layers,
  ChefHat,
  Eye,
  Clock,
  ArrowRight,
} from 'lucide-react';
import {
  REGIONAL_COMMUNITY_RECIPES,
  COMMON_CROSS_COMMUNITY_VEGETABLES,
  type CommunityRecipeKit,
} from '@/data/regionalCommunityRecipes';

export function RegionalCommunityRecipeBlog() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<CommunityRecipeKit>(
    REGIONAL_COMMUNITY_RECIPES[0]
  );
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);

  const filtered =
    selectedLanguage === 'all'
      ? REGIONAL_COMMUNITY_RECIPES
      : REGIONAL_COMMUNITY_RECIPES.filter((r) => r.language.toLowerCase() === selectedLanguage.toLowerCase());

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-card">
      {/* Blog Header & Read-Only Notice */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-950 border border-amber-300">
            <BookOpen className="h-3.5 w-3.5 text-amber-800" />
            Culinary Heritage Blog · Read &amp; Watch Only
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
            State &amp; Language-Based Traditional Recipe Guides
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-600 max-w-2xl">
            Explore authentic recipes across Gujarati, Marathi, Punjabi, and Sindhi kitchens. Read cultural preparation techniques, common synced vegetables, and stream curated cooking tutorials. (Downloads disabled).
          </p>
        </div>

        {/* Read-Only Badge */}
        <div className="flex items-center gap-2 self-start md:self-auto rounded-xl bg-stone-100 px-3.5 py-1.5 text-xs font-bold text-stone-700 border border-stone-200">
          <Lock className="h-3.5 w-3.5 text-stone-500" />
          <span>Read-Only Portal · Upload Ready</span>
        </div>
      </div>

      {/* Language / State Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-ink-700 mr-2">Browse by Language / State:</span>
        {[
          { id: 'all', label: 'All Regions' },
          { id: 'gujarati', label: 'ગુજરાતી (Gujarat)' },
          { id: 'marathi', label: 'मराठी (Maharashtra)' },
          { id: 'punjabi', label: 'ਪੰਜਾਬੀ (Punjab)' },
          { id: 'sindhi', label: 'سنڌي / સિંધી (Heritage)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedLanguage(tab.id)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              selectedLanguage === tab.id
                ? 'bg-ink-950 text-white shadow-soft'
                : 'bg-stone-50 border border-stone-200 text-ink-700 hover:bg-stone-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Featured Recipe Showcase */}
      <div className="mt-8 rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/50 via-white to-amber-50/40 p-6 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Video Preview Card */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-emerald-300 bg-ink-950 text-white shadow-lift aspect-video flex flex-col justify-between p-5">
              {/* Background gradient decorative glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-md bg-emerald-600/90 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                  {selectedRecipe.community} ({selectedRecipe.language})
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-black/40 px-2 py-0.5 rounded-full">
                  <Clock className="h-3 w-3" /> {selectedRecipe.cookingTimeMinutes} mins
                </span>
              </div>

              {/* Play Button Trigger */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <button
                  type="button"
                  onClick={() => setShowVideoModal(true)}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-ink-950 shadow-lift transition-transform duration-300 group-hover:scale-110"
                  aria-label="Play Recipe Tutorial"
                >
                  <Play className="h-6 w-6 fill-ink-950 ml-0.5" />
                </button>
                <p className="mt-2 text-xs font-bold text-white drop-shadow">
                  Watch Authentic Video Tutorial
                </p>
              </div>

              <div className="relative z-10">
                <p className="font-display text-base font-bold text-white line-clamp-1">
                  {selectedRecipe.name}
                </p>
                <p className="text-xs text-emerald-200 font-medium">
                  {selectedRecipe.vernacularName}
                </p>
              </div>
            </div>

            {/* Video Upload Callout for Community Food Creators */}
            <div className="mt-3 rounded-xl border border-stone-200 bg-stone-50 p-3 text-[11px] text-ink-600 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-ink-800">
                <Video className="h-3.5 w-3.5 text-amber-700" />
                Are you a home chef?
              </span>
              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                Community Upload Portal Ready
              </span>
            </div>
          </div>

          {/* Right Column: Culinary Recipe Insights */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  {selectedRecipe.state} Culinary Tradition
                </span>
              </div>
              <h4 className="mt-1 font-display text-2xl font-extrabold text-ink-950">
                {selectedRecipe.name}
              </h4>
              <p className="text-sm font-bold text-emerald-900">
                {selectedRecipe.vernacularName}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-ink-700 leading-relaxed font-normal">
              {selectedRecipe.description}
            </p>

            {/* Pre-Cut Style & Chef Guidance */}
            <div className="rounded-2xl bg-white p-4 border border-stone-200 space-y-2 text-xs">
              <p className="font-bold text-ink-900 flex items-center gap-1.5">
                <ChefHat className="h-4 w-4 text-emerald-700" />
                Preparation Guidance &amp; Technique:
              </p>
              <p className="text-ink-600">{selectedRecipe.prepStyle}</p>
              <p className="text-emerald-900 font-medium bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                <strong>Chef Tip:</strong> {selectedRecipe.chefNote}
              </p>
            </div>

            {/* Exploded Vegetables List */}
            <div>
              <p className="text-xs font-bold text-ink-800 mb-2">
                Synchronized Fresh Vegetables inside this recipe:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedRecipe.heroVegetables.map((veg, i) => (
                  <span
                    key={i}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 border border-emerald-200"
                  >
                    ✓ {veg}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Common Synced Vegetables Section across Regional Cuisines */}
      <div className="mt-10 rounded-2xl bg-stone-50/80 p-6 border border-stone-200">
        <div className="flex items-center gap-2 text-ink-950 font-display font-bold text-lg mb-1">
          <Layers className="h-5 w-5 text-emerald-700" />
          Cross-Community Common Synced Vegetables
        </div>
        <p className="text-xs text-ink-600 mb-5">
          These essential farm staples sync across Gujarati, Marathi, Punjabi, and Sindhi kitchens—allowing households to club ingredients seamlessly for multiple regional dishes without kitchen waste:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMMON_CROSS_COMMUNITY_VEGETABLES.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs hover:border-emerald-300 transition-all"
            >
              <p className="font-display text-sm font-bold text-ink-950">
                {item.name}
              </p>
              <p className="text-[11px] font-bold text-emerald-800 mt-0.5">
                {item.vernacular}
              </p>
              <p className="text-[11px] text-ink-500 mt-2 leading-snug">
                {item.role}
              </p>
              <div className="mt-3 pt-2 border-t border-stone-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400 block mb-1">
                  Synced Across:
                </span>
                <div className="flex flex-wrap gap-1">
                  {item.cuisines.map((c, i) => (
                    <span
                      key={i}
                      className="rounded bg-stone-100 px-1.5 py-0.5 text-[9px] font-semibold text-ink-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-3xl rounded-3xl bg-ink-950 p-4 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 px-2 border-b border-white/10">
              <span className="font-display font-bold text-sm">
                Cooking Tutorial: {selectedRecipe.name}
              </span>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black mt-3">
              {selectedRecipe.recipeVideoUrl ? (
                <iframe
                  src={selectedRecipe.recipeVideoUrl}
                  title={selectedRecipe.name}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-white/60">
                  Video tutorial upload pending admin review.
                </div>
              )}
            </div>

            <p className="text-center text-[11px] text-white/60 mt-3">
              Protected read-only playback. Direct downloading or extracting stream is disabled per JVLSD content policy.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
