export interface CuttingStyleOption {
  id: string;
  label: string;
  description: string;
  example: string;
  icon: string;
}

export const CUTTING_STYLES: CuttingStyleOption[] = [
  { id: 'diced', label: 'Diced / Cube Cut', description: '5–15 mm (¼–½ in) cubes — Dry sabzi, dal, sambar & salads', example: 'Potato / Paneer', icon: '🧊' },
  { id: 'large', label: 'Large Cuts', description: '19–20 mm (¾ in) cubes — Wet curries, kadhai & slow-simmered gravies', example: 'Bottle Gourd / Pumpkin', icon: '🎃' },
  { id: 'julienne', label: 'Julienne Cut', description: '3×3×50–65 mm matchsticks — Dry stir-fry, garnishes & wraps', example: 'Carrot / Capsicum', icon: '🥕' },
  { id: 'sandwich', label: 'Sandwich Cut', description: '2–5 mm uniform slices — Sandwiches, wraps & fresh platters', example: 'Cucumber / Tomato', icon: '🥪' },
  { id: 'minced', label: 'Minced', description: '1.5–3 mm (⅛ in) fine mince — Tadka aromatics & bhaji bases', example: 'Garlic / Ginger / Chilli', icon: '🧄' },
  { id: 'thin_slices', label: 'Thin Slices', description: '2–6 mm rounds/coins — Lauki/bhindi tawa fry & koshimbir', example: 'Onion / Radish', icon: '🧅' },
  { id: 'custom', label: "Customer's Preferred Cut", description: 'Specify your own preparation style or cut size', example: 'Custom', icon: '✨' },
];

export const SERVING_PACK_SIZES = ['250 g', '500 g', 'Custom quantity'] as const;

export const READY_TO_COOK_OPTIONS = [
  'Yes, I would prefer ready-to-cook packs.',
  'Yes, but only for selected vegetables and fruits.',
  'I prefer whole vegetables and fruits.',
  'I would like to explore these options later.',
] as const;

export interface FestivalRecord {
  id: string;
  name: string;
  month: number; // 1-12
  day: number;
  region: 'Gujarat' | 'All India';
  icon: string;
  description: string;
  active: boolean;
}

export const FESTIVAL_CATALOGUE: FestivalRecord[] = [
  { id: 'uttarayan', name: 'Uttarayan', month: 1, day: 14, region: 'Gujarat', icon: '🪁', description: 'Undhiyu veggies & kite-flying specials', active: true },
  { id: 'holi', name: 'Holi', month: 3, day: 14, region: 'All India', icon: '🎨', description: 'Festival of colours & family feasts', active: true },
  { id: 'janmashtami', name: 'Janmashtami', month: 8, day: 26, region: 'All India', icon: '🦚', description: 'Fasting fruits & dairy essentials', active: true },
  { id: 'ganesh', name: 'Ganesh Chaturthi', month: 9, day: 7, region: 'All India', icon: '🙏', description: 'Modak, coconut & fresh fruit baskets', active: true },
  { id: 'navratri', name: 'Navratri', month: 10, day: 3, region: 'Gujarat', icon: '🪔', description: '9-night vrat fruits, potato & dairy', active: true },
  { id: 'diwali', name: 'Diwali', month: 10, day: 20, region: 'All India', icon: '✨', description: 'Festive guest & family celebration baskets', active: true },
  { id: 'christmas', name: 'Christmas & New Year', month: 12, day: 25, region: 'All India', icon: '🎄', description: 'Exotic salad & winter party packs', active: true },
];

export function getUpcomingFestivals(locationHint: string, now: Date = new Date()): FestivalRecord[] {
  const isGujarat = /gujarat|ahmedabad|surat|vadodara|rajkot|380/i.test(locationHint);
  const currentMonth = now.getMonth() + 1;
  const upcomingMonths = new Set<number>([
    currentMonth,
    ((currentMonth) % 12) + 1,
    ((currentMonth + 1) % 12) + 1,
  ]);

  const filtered = FESTIVAL_CATALOGUE.filter((f) => {
    if (!f.active) return false;
    if (!upcomingMonths.has(f.month)) return false;
    return f.region === 'All India' || (isGujarat && f.region === 'Gujarat');
  });

  // Fallback to all active regional/national festivals if none fall in the exact 3-month window
  return filtered.length > 0
    ? filtered
    : FESTIVAL_CATALOGUE.filter((f) => f.active && (f.region === 'All India' || (isGujarat && f.region === 'Gujarat')));
}
