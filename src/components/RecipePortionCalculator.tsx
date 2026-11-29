import { useState, useMemo } from 'react';
import {
  ChefHat,
  Users,
  Scale,
  Sparkles,
  Package,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Sliders,
} from 'lucide-react';
import {
  REGIONAL_COMMUNITY_RECIPES,
  type CommunityRecipeKit,
} from '@/data/regionalCommunityRecipes';
import {
  HOUSEHOLD_SCALE_DEFINITIONS,
  type HouseholdSizeType,
} from '@/lib/firestoreService';

interface RecipePortionCalculatorProps {
  onSelectKit?: (kit: CommunityRecipeKit, boxQty: number, boxSize: 250 | 500) => void;
  className?: string;
}

export function RecipePortionCalculator({
  onSelectKit,
  className = '',
}: RecipePortionCalculatorProps) {
  const [selectedCommunity, setSelectedCommunity] = useState<
    'All' | 'Gujarati' | 'Marathi' | 'Punjabi' | 'Sindhi'
  >('All');
  const [selectedKitId, setSelectedKitId] = useState<string>(
    REGIONAL_COMMUNITY_RECIPES[0].id
  );
  
  // Selection Mode: by family member count scale OR by custom raw weight
  const [calculationMode, setCalculationMode] = useState<'servings' | 'weight'>(
    'servings'
  );
  
  // Selected Household Scale: S (1), NF_NW (2), L (4), XL (6), JF_EF (8), FF_FG (10+)
  const [householdScale, setHouseholdScale] = useState<HouseholdSizeType>('NF_NW');
  const [customServings, setCustomServings] = useState<number>(2);
  const [customGrams, setCustomGrams] = useState<number>(500);
  const [preferredBoxSize, setPreferredBoxSize] = useState<250 | 500>(500);
  const [showExplodedBreakdown, setShowExplodedBreakdown] = useState<boolean>(true);

  const filteredKits = useMemo(() => {
    if (selectedCommunity === 'All') return REGIONAL_COMMUNITY_RECIPES;
    return REGIONAL_COMMUNITY_RECIPES.filter(
      (k) => k.community === selectedCommunity
    );
  }, [selectedCommunity]);

  const activeKit = useMemo(() => {
    return (
      REGIONAL_COMMUNITY_RECIPES.find((k) => k.id === selectedKitId) ||
      REGIONAL_COMMUNITY_RECIPES[0]
    );
  }, [selectedKitId]);

  // Determine effective serving count
  const effectiveServings = useMemo(() => {
    if (calculationMode === 'servings') {
      const scaleInfo = HOUSEHOLD_SCALE_DEFINITIONS[householdScale];
      return scaleInfo ? scaleInfo.memberCountMin : customServings;
    } else {
      return Math.max(1, Math.round(customGrams / activeKit.singleServeGrams));
    }
  }, [calculationMode, householdScale, customServings, customGrams, activeKit]);

  // Total standard recommended net grams needed
  const standardRecommendedGrams = useMemo(() => {
    return effectiveServings * activeKit.singleServeGrams;
  }, [effectiveServings, activeKit]);

  // Actual selected grams (servings mode uses recommended; weight mode uses custom input)
  const actualSelectedGrams = useMemo(() => {
    if (calculationMode === 'servings') {
      return standardRecommendedGrams;
    }
    return customGrams;
  }, [calculationMode, standardRecommendedGrams, customGrams]);

  // Quantity Adequacy Evaluation (Backend Logic Informing User: Low, High, or Adequate)
  const adequacyAnalysis = useMemo(() => {
    const ratio = actualSelectedGrams / (standardRecommendedGrams || 1);
    const diffGrams = Math.abs(actualSelectedGrams - standardRecommendedGrams);

    if (ratio < 0.8) {
      return {
        status: 'low' as const,
        label: 'Low / Insufficient Serving',
        color: 'text-amber-700 bg-amber-50 border-amber-300',
        badgeColor: 'bg-amber-600 text-white',
        icon: TrendingDown,
        message: `Current selection (${actualSelectedGrams}g) is ~${diffGrams}g lower than the balanced portion for ${effectiveServings} adult serve(s). Might fall short during dinner.`,
      };
    } else if (ratio > 1.35) {
      return {
        status: 'high' as const,
        label: 'Excess / Higher than Standard',
        color: 'text-rose-700 bg-rose-50 border-rose-300',
        badgeColor: 'bg-rose-600 text-white',
        icon: TrendingUp,
        message: `Current selection (${actualSelectedGrams}g) is ~${diffGrams}g higher than standard intake for ${effectiveServings} serve(s). Risk of leftover refrigerated produce.`,
      };
    } else {
      return {
        status: 'adequate' as const,
        label: 'Balanced & Adequate Quantity',
        color: 'text-emerald-800 bg-emerald-50 border-emerald-300',
        badgeColor: 'bg-emerald-700 text-white',
        icon: CheckCircle2,
        message: `Perfect! Exactly matches the nutritional guideline (${actualSelectedGrams}g) for ${effectiveServings} serve(s). Zero leftover waste.`,
      };
    }
  }, [actualSelectedGrams, standardRecommendedGrams, effectiveServings]);

  // Automated calculation of boxes required
  const boxesCalculation = useMemo(() => {
    const boxSize = preferredBoxSize;
    const count = Math.ceil(actualSelectedGrams / boxSize);
    const boxDef =
      activeKit.boxOptions.find((b) => b.grams === boxSize) ||
      activeKit.boxOptions[0];
    const estimatedCost = count * boxDef.boxPrice;

    return {
      boxSize,
      boxCount: Math.max(1, count),
      totalWeightGrams: Math.max(1, count) * boxSize,
      estimatedCost,
      singleBoxPrice: boxDef.boxPrice,
    };
  }, [actualSelectedGrams, preferredBoxSize, activeKit]);

  // Exploded individual vegetable breakdown based on ratios
  const explodedBreakdown = useMemo(() => {
    return activeKit.explodedIngredients.map((ing) => {
      const netWeightGrams = Math.round((actualSelectedGrams * ing.ratioPercent) / 100);
      return {
        ...ing,
        actualGram: netWeightGrams,
      };
    });
  }, [activeKit, actualSelectedGrams]);

  return (
    <div
      className={`rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-white via-emerald-50/20 to-amber-50/30 p-6 sm:p-10 shadow-lift ${className}`}
    >
      {/* Header with Household Empathy Message */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-900">
            <ChefHat className="h-4 w-4 text-emerald-700" />
            Kitchen Empathy · Regional Recipe Portion &amp; Exploded Box Calculator
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
            Smart Exploded Boxes: Exact Grams for Every Family Member
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-600 max-w-2xl">
            Auto-calculates the exact cut vegetable / fruit grams and eco-friendly boxes needed based on your family member count or custom weight preference. Real-time feedback alerts if selection is low, adequate, or high.
          </p>
        </div>

        <span className="self-start md:self-auto rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-900 border border-amber-300">
          Admin Toggle Activation Mode
        </span>
      </div>

      {/* Community Recipe Selector Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-ink-700 mr-2">Community Flavours:</span>
        {(['All', 'Gujarati', 'Marathi', 'Punjabi', 'Sindhi'] as const).map(
          (comm) => (
            <button
              key={comm}
              type="button"
              onClick={() => setSelectedCommunity(comm)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                selectedCommunity === comm
                  ? 'bg-ink-950 text-white shadow-soft'
                  : 'bg-white border border-stone-200 text-ink-700 hover:bg-stone-100'
              }`}
            >
              {comm}
            </button>
          )
        )}
      </div>

      {/* Recipe Cards Carousel / Grid */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {filteredKits.map((kit) => (
          <button
            key={kit.id}
            type="button"
            onClick={() => setSelectedKitId(kit.id)}
            className={`text-left p-4 rounded-2xl border transition-all ${
              selectedKitId === kit.id
                ? 'border-emerald-500 bg-white shadow-lift ring-2 ring-emerald-500/20'
                : 'border-stone-200 bg-white/70 hover:bg-white hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {kit.community} ({kit.state})
              </span>
              <span className="text-xs font-bold text-ink-900">
                ₹{kit.boxOptions[0].boxPrice} / 250g
              </span>
            </div>
            <h4 className="mt-2 font-display text-sm font-bold text-ink-950 line-clamp-1">
              {kit.name}
            </h4>
            <p className="text-[11px] text-emerald-900 font-medium">
              {kit.vernacularName}
            </p>
            <p className="mt-1 text-[11px] text-ink-500 line-clamp-2 leading-relaxed">
              {kit.description}
            </p>
          </button>
        ))}
      </div>

      {/* Interactive Calculation Hub */}
      <div className="mt-8 rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-soft">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls: Servings vs Weight */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
              <ChefHat className="h-5 w-5 text-emerald-600" />
              <div>
                <h4 className="font-display text-lg font-bold text-ink-950">
                  {activeKit.name}
                </h4>
                <p className="text-xs text-ink-600">{activeKit.chefNote}</p>
              </div>
            </div>

            {/* Toggle Mode */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-ink-700">Calculate By:</span>
              <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setCalculationMode('servings')}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    calculationMode === 'servings'
                      ? 'bg-white text-emerald-900 shadow-2xs'
                      : 'text-ink-600 hover:text-ink-900'
                  }`}
                >
                  Family Member Scale
                </button>
                <button
                  type="button"
                  onClick={() => setCalculationMode('weight')}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    calculationMode === 'weight'
                      ? 'bg-white text-emerald-900 shadow-2xs'
                      : 'text-ink-600 hover:text-ink-900'
                  }`}
                >
                  By Weight (Grams)
                </button>
              </div>
            </div>

            {/* Mode A: Family Scale Dropdown / Quick Select */}
            {calculationMode === 'servings' ? (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-ink-800">
                  Select Household Scale (Defined by Member Count):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(
                    ['S', 'NF_NW', 'L', 'XL', 'JF_EF', 'FF_FG'] as HouseholdSizeType[]
                  ).map((code) => {
                    const def = HOUSEHOLD_SCALE_DEFINITIONS[code];
                    const isSelected = householdScale === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setHouseholdScale(code)}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50/80 ring-1 ring-emerald-500'
                            : 'border-stone-200 bg-white hover:border-emerald-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{def.icon}</span>
                          <span className="text-[10px] font-black text-emerald-800 uppercase">
                            {def.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-bold text-ink-900 leading-tight">
                          {def.label}
                        </p>
                        <p className="text-[10px] text-ink-500">{def.countRange}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Mode B: Direct Gram Input */
              <div className="space-y-3">
                <label className="block text-xs font-bold text-ink-800">
                  Exact Vegetable Weight Needed:
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {[250, 500, 750, 1000, 1500, 2000].map((gm) => (
                    <button
                      key={gm}
                      type="button"
                      onClick={() => setCustomGrams(gm)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
                        customGrams === gm
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-stone-200 bg-white text-ink-700 hover:bg-stone-50'
                      }`}
                    >
                      {gm >= 1000 ? `${gm / 1000} kg` : `${gm}g`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Packaging Preference: 250g Box vs 500g Box */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-ink-700">
                Box Packaging Preference:
              </span>
              <div className="inline-flex gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPreferredBoxSize(250)}
                  className={`px-3 py-1 rounded-lg border ${
                    preferredBoxSize === 250
                      ? 'border-emerald-600 bg-emerald-100 text-emerald-900'
                      : 'border-stone-200 bg-white text-ink-600'
                  }`}
                >
                  250g Breathable Box
                </button>
                <button
                  type="button"
                  onClick={() => setPreferredBoxSize(500)}
                  className={`px-3 py-1 rounded-lg border ${
                    preferredBoxSize === 500
                      ? 'border-emerald-600 bg-emerald-100 text-emerald-900'
                      : 'border-stone-200 bg-white text-ink-600'
                  }`}
                >
                  500g Family Fresh Box
                </button>
              </div>
            </div>

            {/* Real-time Adequacy Banner (High / Low / Adequate) */}
            <div className={`p-4 rounded-2xl border ${adequacyAnalysis.color} space-y-1`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold flex items-center gap-1.5">
                  <adequacyAnalysis.icon className="h-4 w-4" />
                  Quantity Check:
                </span>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${adequacyAnalysis.badgeColor}`}>
                  {adequacyAnalysis.label}
                </span>
              </div>
              <p className="text-xs leading-relaxed">{adequacyAnalysis.message}</p>
            </div>

            {/* Exploded Ingredients Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowExplodedBreakdown((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline"
              >
                <Layers className="h-3.5 w-3.5" />
                {showExplodedBreakdown ? 'Hide' : 'View'} Exploded Vegetable Quantity Breakdown ({explodedBreakdown.length} items)
              </button>

              {showExplodedBreakdown && (
                <div className="mt-3 overflow-hidden rounded-2xl border border-stone-200 bg-stone-50/70 p-3 space-y-2">
                  <p className="text-[11px] font-bold text-ink-700">
                    Exploded Share inside your {actualSelectedGrams}g Recipe Box:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {explodedBreakdown.map((item, idx) => (
                      <div key={idx} className="p-2 rounded-xl bg-white border border-stone-200/80 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-ink-900">{item.vegName}</span>
                          <span className="font-mono text-emerald-900 font-bold bg-emerald-50 px-1.5 py-0.5 rounded text-[11px]">
                            {item.actualGram}g ({item.ratioPercent}%)
                          </span>
                        </div>
                        <p className="text-[10px] text-ink-500 mt-0.5">
                          Cut Style: {item.prepCutStyle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Results Card: Auto-Calculated Summary */}
          <div className="lg:col-span-5 rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50/90 to-teal-50/80 p-5 sm:p-6 text-ink-950 shadow-soft sticky top-24">
            <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-900">
                Automated Kitchen Accounting
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white text-xs">
                ✓
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-ink-600">Calculated Servings:</span>
                <span className="font-bold text-ink-950 text-sm">
                  {effectiveServings} Person{effectiveServings > 1 ? 's' : ''}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-ink-600">Total Net Weight Required:</span>
                <span className="font-bold text-emerald-950 text-sm">
                  {actualSelectedGrams}g (
                  {(actualSelectedGrams / 1000).toFixed(2)} kg)
                </span>
              </div>

              <div className="flex items-center justify-between bg-white/80 p-2.5 rounded-xl border border-emerald-200">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-emerald-700" />
                  <span className="font-bold text-ink-900">
                    {boxesCalculation.boxCount} × {boxesCalculation.boxSize}g Box
                    {boxesCalculation.boxCount > 1 ? 'es' : ''}
                  </span>
                </div>
                <span className="text-xs text-ink-600">
                  Total {boxesCalculation.totalWeightGrams}g
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-emerald-200">
                <span className="font-bold text-ink-800 text-sm">
                  Estimated Pack Total:
                </span>
                <span className="font-display font-extrabold text-xl text-emerald-950">
                  ₹{boxesCalculation.estimatedCost}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/90 p-3 border border-emerald-200 text-[11px] text-ink-600 leading-snug">
              <p className="font-bold text-emerald-900 flex items-center gap-1.5 mb-0.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                Hygiene &amp; Non-Cancellable Notice:
              </p>
              Pre-cut to order in certified biodegradable breathable containers.
              Once placed and paid, non-cancellable to prevent cellular oxidation.
            </div>

            <button
              type="button"
              disabled
              className="mt-4 w-full rounded-xl bg-ink-200 text-ink-600 py-2.5 text-xs font-bold text-center cursor-not-allowed select-none"
            >
              Recipe Pre-Cut Packs (Phased Activation by Year End)
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
