import { useState } from 'react';
import {
  ChefHat,
  Utensils,
  Users,
  Info,
  ShoppingBasket,
  CheckCircle2,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';

export type CuisineRecipe = {
  id: string;
  cuisine: string;
  tag: string;
  dishes: string;
  commonVeggies: string[];
  recipeNote: string;
  price250g: number;
  price500g: number;
};

const CUISINE_RECIPES: CuisineRecipe[] = [
  {
    id: 'south-indian',
    cuisine: 'South Indian Belt',
    tag: 'Sambar · Rasam · Poriyal',
    dishes: 'Drumstick Sambar, Carrot-Beans Poriyal, Avial & Tomato Rasam',
    commonVeggies: ['Drumstick', 'Carrot', 'French Beans', 'Tomato', 'Onion', 'Curry Leaves'],
    recipeNote:
      '90–95% common base: Diced carrot, beans, drumstick & tomato. Temper with mustard, curry leaves & hing; simmer with sambar/rasam spice.',
    price250g: 45,
    price500g: 85,
  },
  {
    id: 'punjabi',
    cuisine: 'Punjabi',
    tag: 'Mix Veg · Tadka · Sabzi',
    dishes: 'Punjabi Mix Veg, Aloo Gobi, Dal Tadka & Paneer Base',
    commonVeggies: ['Tomato', 'Onion', 'Capsicum', 'Cauliflower', 'Carrot', 'Green Peas'],
    recipeNote:
      '90–95% common base: Fine-chopped onion-tomato masala base with diced cauliflower, carrot & capsicum. Ready for rich tadka or dry sabzi.',
    price250g: 48,
    price500g: 90,
  },
  {
    id: 'maharashtrian',
    cuisine: 'Maharashtrian',
    tag: 'Usal · Vangi · Pithla',
    dishes: 'Bharli Vangi, Matki Usal, Batata Bhaji & Kothimbir',
    commonVeggies: ['Brinjal', 'Potato', 'Onion', 'Tomato', 'Green Chilli', 'Coriander'],
    recipeNote:
      '90–95% common base: Sliced onion, potato, small brinjal & fresh coriander. Ideal for goda masala gravies & quick tiffin bhaji.',
    price250g: 42,
    price500g: 80,
  },
  {
    id: 'gujarati',
    cuisine: 'Gujarati',
    tag: 'Daily Shaak · Dal · Kadhi',
    dishes: 'Dudhi Chana, Bhinda Shaak, Ringan Batata & Dal Dhokli',
    commonVeggies: ['Bottle Gourd (Dudhi)', 'Bhindi', 'Tomato', 'Potato', 'Coriander', 'Ginger-Chilli'],
    recipeNote:
      '90–95% common base: Cleanly cubed dudhi, bhindi, potato & tomato. Balanced for mild sweet-tangy Gujarati daily shaak.',
    price250g: 40,
    price500g: 75,
  },
  {
    id: 'jain-swaminarayan',
    cuisine: 'Jain / Swaminarayan',
    tag: 'No Onion · No Garlic · Sattvic',
    dishes: 'Jain Paneer, Dudhi-Tomato Shaak, Kela Sabzi & Dal',
    commonVeggies: ['Tomato', 'Bottle Gourd', 'Capsicum', 'Raw Banana', 'French Beans', 'Coriander'],
    recipeNote:
      '100% Sattvic (No Onion, No Garlic, No Root Veggies). Hygienically cut on dedicated Jain/Swaminarayan boards.',
    price250g: 46,
    price500g: 88,
  },
  {
    id: 'fasting',
    cuisine: 'Fasting (Vrat / Upvas)',
    tag: 'Upvas Special · Pure',
    dishes: 'Farali Aloo, Sweet Potato (Shakariya), Dudhi Halwa & Kela',
    commonVeggies: ['Potato', 'Sweet Potato', 'Raw Banana', 'Bottle Gourd', 'Green Chilli', 'Coriander'],
    recipeNote:
      '90–95% common fasting base: Peeled & cubed potato, sweet potato, raw banana & dudhi—ready for sendha namak & peanut tadka.',
    price250g: 44,
    price500g: 82,
  },
];

export interface RecipeBasketBuilderProps {
  onAddBasket?: (item: { name: string; price: number; qty: number; packSize: '250g' | '500g' }) => void;
}

export function RecipeBasketBuilder({ onAddBasket }: RecipeBasketBuilderProps) {
  const [selectedId, setSelectedId] = useState<string>(CUISINE_RECIPES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [packSize, setPackSize] = useState<'250g' | '500g'>('250g');
  const [persons, setPersons] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const activeRecipe =
    CUISINE_RECIPES.find((r) => r.id === (hoveredId || selectedId)) || CUISINE_RECIPES[0];

  const unitPrice = packSize === '250g' ? activeRecipe.price250g : activeRecipe.price500g;
  const totalPrice = unitPrice * persons;

  const handleAdd = () => {
    if (onAddBasket) {
      onAddBasket({
        name: `${activeRecipe.cuisine} Cut-Veg Basket (${packSize} × ${persons} ${persons === 1 ? 'Person' : 'Persons'})`,
        price: unitPrice,
        qty: persons,
        packSize,
      });
    }
    setAddedToast(`Added ${activeRecipe.cuisine} (${packSize} × ${persons}) to your order!`);
    setTimeout(() => setAddedToast(null), 3000);
  };

  return (
    <div className="mt-6 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/50 p-5 sm:p-6 shadow-card space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/60 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
            <ChefHat className="h-3.5 w-3.5" /> Cut-Veg + Recipe-Based Common Basket (90–95% Match)
          </span>
          <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink-950">
            Zonal Cuisine Cut-Veg Baskets (250g / 500g · 1 Person Meal &amp; Guest Scaling)
          </h3>
          <p className="mt-1 text-xs text-ink-600">
            Hover or click any cuisine below to view the <strong>Recipe Note</strong> &amp; 90–95% common vegetable clubbing. Start with <strong>250g / 500g</strong> for 1 person, 1 meal—and scale for family or guests.
          </p>
        </div>
      </div>

      {/* Cuisine Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CUISINE_RECIPES.map((rec) => {
          const isSelected = rec.id === selectedId;
          return (
            <button
              key={rec.id}
              type="button"
              onClick={() => setSelectedId(rec.id)}
              onMouseEnter={() => setHoveredId(rec.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`rounded-2xl p-4 text-left border transition-all ${
                isSelected
                  ? 'border-emerald-700 bg-white ring-2 ring-emerald-200 shadow-soft'
                  : 'border-ink-100 bg-white/80 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-extrabold text-ink-950">{rec.cuisine}</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                  {rec.tag}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-ink-600 line-clamp-2">{rec.dishes}</p>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-emerald-800">
                <span>250g: ₹{rec.price250g} · 500g: ₹{rec.price500g}</span>
                <span className="inline-flex items-center gap-1 text-[10px] text-ink-500">
                  <Info className="h-3 w-3" /> Hover/Click Note
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Recipe Note & Pack/Guest Selector */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Utensils className="h-4 w-4 text-emerald-700" />
              <h4 className="font-display text-sm sm:text-base font-extrabold text-emerald-950">
                {activeRecipe.cuisine} — Recipe Note &amp; Common Veggie Basket
              </h4>
            </div>
            <p className="text-xs text-ink-700 leading-relaxed">{activeRecipe.recipeNote}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeRecipe.commonVeggies.map((veg) => (
                <span
                  key={veg}
                  className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200"
                >
                  ✓ {veg}
                </span>
              ))}
            </div>
          </div>

          {/* Pack Size & Person/Guest Multiplier */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 bg-stone-50 p-3.5 rounded-2xl border border-ink-100">
            <div>
              <p className="text-[10px] font-bold uppercase text-ink-500 mb-1">1-Meal Pack</p>
              <div className="flex rounded-xl bg-white p-1 border border-ink-200">
                {(['250g', '500g'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPackSize(sz)}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                      packSize === sz ? 'bg-emerald-800 text-white' : 'text-ink-600 hover:text-ink-900'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase text-ink-500 mb-1 flex items-center gap-1">
                <Users className="h-3 w-3" /> Persons / Guests
              </p>
              <div className="flex items-center gap-2 bg-white rounded-xl border border-ink-200 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setPersons((p) => Math.max(1, p - 1))}
                  className="p-1 text-ink-600 hover:text-ink-950"
                  aria-label="Decrease persons"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-extrabold text-ink-950">{persons}</span>
                <button
                  type="button"
                  onClick={() => setPersons((p) => p + 1)}
                  className="p-1 text-ink-600 hover:text-ink-950"
                  aria-label="Increase persons"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="btn-primary px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <ShoppingBasket className="h-4 w-4" />
              Add Basket · ₹{totalPrice}
            </button>
          </div>
        </div>

        {addedToast && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{addedToast}</span>
          </div>
        )}
      </div>
    </div>
  );
}
