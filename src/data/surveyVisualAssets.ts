/**
 * Centralized visual asset mapping for the 16-screen JVLSD-FD Survey.
 * Uses lightweight inline SVG data URIs for scenario/method illustrations
 * so they load instantaneously with zero external network failures.
 */

const svgUri = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export const HOUSEHOLD_MEMBER_VISUALS: Record<string, string> = {
  adults: '/images/survey/household/adults.jpg',
  children: '/images/survey/household/children.jpg',
  teens: '/images/survey/household/teens.jpg',
  elders: '/images/survey/household/elders.jpg',
};

export const DIETARY_LIFESTYLE_VISUALS: Record<string, string> = {
  Vegetarian: '/images/survey/dietary/vegetarian.jpg',
  Jain: '/images/survey/dietary/jain.jpg',
  Vegan: '/images/survey/dietary/vegan.jpg',
  Eggetarian: '/images/survey/dietary/eggetarian.jpg',
  'Non-Vegetarian': '/images/survey/dietary/non-vegetarian.jpg',
  'Mixed household': '/images/survey/dietary/mixed-household.jpg',
};

export const RECIPE_CUISINE_VISUALS: Record<string, string> = {
  Gujarati: '/images/survey/dietary/vegetarian.jpg',
  Kathiyawadi: '/images/survey/dietary/vegetarian.jpg',
  Punjabi: '/images/survey/recipe-kits/punjabi.jpg',
  'North Indian': '/images/survey/recipe-kits/north-indian.jpg',
  'South Indian': '/images/survey/dietary/vegan.jpg',
  'Jain cuisine': '/images/survey/dietary/jain.jpg',
};

export const DELIVERY_METHOD_VISUALS: Record<string, string> = {
  'Silent bag drop – No bell': svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" fill="none">
      <rect width="120" height="90" rx="12" fill="#ECFDF5"/>
      <rect x="38" y="14" width="44" height="62" rx="4" fill="#064E35"/>
      <circle cx="74" cy="45" r="3" fill="#FBBF24"/>
      <path d="M48 56h24l-2 18H50l-2-18z" fill="#D97706"/>
      <path d="M54 56c0-4 12-4 12 0" stroke="#92400E" stroke-width="2.5"/>
    </svg>
  `),
  'Ring bell / Direct handover': svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" fill="none">
      <rect width="120" height="90" rx="12" fill="#ECFDF5"/>
      <circle cx="44" cy="34" r="10" fill="#065F46"/>
      <path d="M30 68c0-10 28-10 28 0" fill="#10B981"/>
      <circle cx="78" cy="34" r="10" fill="#047857"/>
      <path d="M64 68c0-10 28-10 28 0" fill="#34D399"/>
      <rect x="52" y="46" width="16" height="16" rx="2" fill="#F59E0B"/>
    </svg>
  `),
  'Leave with security': svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" fill="none">
      <rect width="120" height="90" rx="12" fill="#ECFDF5"/>
      <rect x="24" y="24" width="72" height="52" rx="6" fill="#064E35"/>
      <path d="M60 32l14 6v10c0 9-6 15-14 18-8-3-14-9-14-18V38l14-6z" fill="#FBBF24"/>
      <path d="M55 48l3 3 7-7" stroke="#064E35" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `),
};

export const SUBSCRIPTION_VISUALS: Record<string, string> = {
  'One-time orders': svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60" fill="none">
      <rect width="80" height="60" rx="10" fill="#F0FDF4"/>
      <rect x="20" y="14" width="40" height="32" rx="4" stroke="#064E35" stroke-width="2.5"/>
      <path d="M20 24h40" stroke="#064E35" stroke-width="2.5"/>
      <circle cx="40" cy="36" r="5" fill="#16A34A"/>
    </svg>
  `),
  Daily: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60" fill="none">
      <rect width="80" height="60" rx="10" fill="#F0FDF4"/>
      <rect x="20" y="14" width="40" height="32" rx="4" stroke="#064E35" stroke-width="2.5"/>
      <path d="M20 24h40" stroke="#064E35" stroke-width="2.5"/>
      <path d="M32 36l5 5 11-10" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `),
};
