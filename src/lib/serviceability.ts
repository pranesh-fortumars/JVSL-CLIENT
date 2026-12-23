export interface PincodeGeoInfo {
  pincode: string;
  locality: string;
  town: string;
  city: string;
  taluka: string;
  district: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
}

export interface DeliveryEligibilityResult {
  pincode: string;
  isValidFormat: boolean;
  isAhmedabadRegular: boolean;
  regularZoneName: string | null;
  isPorterEligible: boolean;
  porterDistanceKm: number | null;
  porterEstimatedFee: number | null;
  porterEligibleCategories: ('vegetables' | 'fruits')[];
  canTakeSurvey: true; // Always true for every visitor
  geo: PincodeGeoInfo | null;
  statusMessage: string;
}

// Ahmedabad Central Hub Origin (Navrangpura / Memnagar Hub)
export const JVLSD_HUB_ORIGIN = {
  name: 'JVLSD-FD Ahmedabad Central Hub',
  lat: 23.0469,
  lng: 72.5318,
};

export const PORTER_MAX_DISTANCE_KM = 5;

export const JVLSD_LOYALTY_POLICY = {
  freeDeliveryRadiusKm: 5,
  monthlyAnchorAmount: 500,
  singleOrderAnchorRequired: true, // A single ₹500+ produce order completes the monthly anchor
  subsequentOrderMin: 250,
  loyaltyDiscountPercent: 10,
  monthlyDiscountCap: 100,
  initialWalletRecharge: 1000,
  optionalTopUps: [200, 500, 1000] as const,
  loyaltyUnlockThreshold: 300,
  loyaltyCashbackUnlock: 100,
  carryForwardLoyaltyPoints: true,
  resetTimezone: 'Asia/Kolkata',
  policyVersion: '2027.01-5km',
  noPackagingCharge: true,
} as const;

export interface RainSurgeConfig {
  enabled: boolean;
  amount: number;
  reason: string;
  porterIncludesWeatherSurcharge: boolean;
}

export const DEFAULT_RAIN_SURGE_CONFIG: RainSurgeConfig = {
  enabled: false,
  amount: 25,
  reason: 'Heavy rainfall or exceptional weather conditions in your area',
  porterIncludesWeatherSurcharge: false,
};

export interface PlatformFeeConfig {
  enabled: boolean;
  amount: number;
  reason: string;
}

export const DEFAULT_PLATFORM_FEE_CONFIG: PlatformFeeConfig = {
  enabled: false,
  amount: 0,
  reason: 'Platform technology & order-processing fee',
};

export interface PaymentMethodOption {
  id: string;
  label: string;
  group: 'upi' | 'cards' | 'other';
  convenienceFee: number;
  badge?: string;
}

export const SUPPORTED_PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'upi_zero',
    label: 'Standard Bank-to-Bank UPI',
    group: 'upi',
    convenienceFee: 0,
    badge: '₹0 Convenience Charge',
  },
  { id: 'card_rupay', label: 'RuPay Credit / Debit', group: 'cards', convenienceFee: 0 },
  { id: 'card_visa', label: 'Visa Credit / Debit', group: 'cards', convenienceFee: 0 },
  { id: 'card_mastercard', label: 'Mastercard Credit / Debit', group: 'cards', convenienceFee: 0 },
  { id: 'card_corporate', label: 'Corporate / Business Cards', group: 'cards', convenienceFee: 0 },
  { id: 'card_insta_emi', label: 'Instant / Insta & EMI Cards', group: 'cards', convenienceFee: 0 },
  { id: 'card_amex_diners', label: 'American Express / Diners Club', group: 'cards', convenienceFee: 0 },
  { id: 'netbanking', label: 'Net Banking', group: 'other', convenienceFee: 0 },
  { id: 'bank_wallets', label: 'Bank Wallets', group: 'other', convenienceFee: 0 },
  { id: 'sodexo', label: 'Sodexo (Eligible Grocery Category)', group: 'other', convenienceFee: 0 },
];

export const ELIGIBLE_CATEGORY_SECTORS = [
  'Education',
  'Government',
  'Utilities',
  'Insurance',
  'Groceries and Supermarkets',
  'NGOs and Charities',
] as const;

export function calculatePlatformFee(config: PlatformFeeConfig): number {
  return config.enabled && config.amount > 0 ? config.amount : 0;
}

export function calculateRainSurgeCharge(
  config: RainSurgeConfig,
  isPorterOrder: boolean
): { applied: boolean; amount: number; message: string | null } {
  if (!config.enabled || config.amount <= 0) {
    return { applied: false, amount: 0, message: null };
  }
  if (isPorterOrder && config.porterIncludesWeatherSurcharge) {
    return { applied: false, amount: 0, message: null };
  }
  return {
    applied: true,
    amount: config.amount,
    message: `Due to heavy rainfall or exceptional delivery conditions in your area, a temporary delivery surcharge of ₹${config.amount} applies.`,
  };
}

export interface SeparateFinancialLedgers {
  customerWalletBalance: number; // Never expires, never reset
  earnedLoyaltyPoints: number; // Carries forward across calendar months
  loyaltyCashbackBalance: number; // Separate configurable cashback ledger
  monthlyAnchorCompleted: boolean; // Resets each calendar month (IST)
  monthlyDiscountRedeemed: number; // Resets each calendar month, capped at ₹100
  porterDeliveryCharge: number; // Payable to Porter without double-charging wallet
  failedDeliveryCharge: number; // Actual verified charge only
}

export function calculateLoyaltyDiscount(
  eligibleProduceTotal: number,
  monthlyAnchorCompleted: boolean,
  monthlyRedeemedSoFar: number
): { discount: number; remainingCap: number; qualifies: boolean } {
  const remainingCap = Math.max(0, JVLSD_LOYALTY_POLICY.monthlyDiscountCap - monthlyRedeemedSoFar);
  const qualifies =
    monthlyAnchorCompleted &&
    eligibleProduceTotal >= JVLSD_LOYALTY_POLICY.subsequentOrderMin &&
    remainingCap > 0;
  if (!qualifies) {
    return { discount: 0, remainingCap, qualifies: false };
  }
  const raw = Math.round((eligibleProduceTotal * JVLSD_LOYALTY_POLICY.loyaltyDiscountPercent) / 100);
  return {
    discount: Math.min(raw, remainingCap),
    remainingCap,
    qualifies: true,
  };
}

// Configurable Ahmedabad Regular Serviceable PIN codes
export const AHMEDABAD_REGULAR_PINS: Record<string, PincodeGeoInfo & { zoneName: string }> = {
  '380052': {
    pincode: '380052',
    zoneName: 'Memnagar / Gurukul — Priority Launch Zone',
    locality: 'Memnagar / Gurukul',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0504,
    lng: 72.5315,
  },
  '380009': {
    pincode: '380009',
    zoneName: 'Navrangpura — Central Hub Zone',
    locality: 'Navrangpura',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0375,
    lng: 72.5608,
  },
  '380015': {
    pincode: '380015',
    zoneName: 'Satellite — Active Launch Zone',
    locality: 'Satellite / Jodhpur',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0265,
    lng: 72.5227,
  },
  '380054': {
    pincode: '380054',
    zoneName: 'Bodakdev / Thaltej — Active Launch Zone',
    locality: 'Bodakdev',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0402,
    lng: 72.5094,
  },
  '380058': {
    pincode: '380058',
    zoneName: 'Bopal — Scheduled Launch Zone',
    locality: 'Bopal',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Daskroi',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0342,
    lng: 72.4631,
  },
  '380008': {
    pincode: '380008',
    zoneName: 'Maninagar — Scheduled Launch Zone',
    locality: 'Maninagar',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 22.9962,
    lng: 72.6025,
  },
};

// Known nearby Ahmedabad PIN codes for Porter 10km Vegetable & Fruit assessment
const KNOWN_AHMEDABAD_OUTER_PINS: Record<string, PincodeGeoInfo> = {
  '380013': {
    pincode: '380013',
    locality: 'Naranpura / Wadaj',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0588,
    lng: 72.5535,
  },
  '380014': {
    pincode: '380014',
    locality: 'Usmanpura / Ashram Road',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0465,
    lng: 72.5678,
  },
  '380051': {
    pincode: '380051',
    locality: 'Vejalpur / Makarba',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0012,
    lng: 72.5152,
  },
  '380061': {
    pincode: '380061',
    locality: 'Ghatlodia / Sola',
    town: 'Ahmedabad',
    city: 'Ahmedabad',
    taluka: 'Ahmedabad City',
    district: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    lat: 23.0715,
    lng: 72.5234,
  },
};

export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export function checkDeliveryEligibility(
  rawPincode: string,
  customCoords?: { lat: number; lng: number } | null
): DeliveryEligibilityResult {
  const pincode = rawPincode.trim();
  const isValidFormat = /^[1-9][0-9]{5}$/.test(pincode);

  if (!isValidFormat) {
    return {
      pincode,
      isValidFormat: false,
      isAhmedabadRegular: false,
      regularZoneName: null,
      isPorterEligible: false,
      porterDistanceKm: null,
      porterEstimatedFee: null,
      porterEligibleCategories: [],
      canTakeSurvey: true,
      geo: null,
      statusMessage: 'Please enter a valid 6-digit Indian PIN code.',
    };
  }

  const regularMatch = AHMEDABAD_REGULAR_PINS[pincode];
  if (regularMatch) {
    const dist = calculateDistanceKm(
      JVLSD_HUB_ORIGIN.lat,
      JVLSD_HUB_ORIGIN.lng,
      customCoords?.lat ?? regularMatch.lat,
      customCoords?.lng ?? regularMatch.lng
    );
    return {
      pincode,
      isValidFormat: true,
      isAhmedabadRegular: true,
      regularZoneName: regularMatch.zoneName,
      isPorterEligible: dist <= PORTER_MAX_DISTANCE_KM,
      porterDistanceKm: dist,
      porterEstimatedFee: dist <= 5 ? 0 : Math.round(35 + dist * 6),
      porterEligibleCategories: ['vegetables', 'fruits'],
      canTakeSurvey: true,
      geo: regularMatch,
      statusMessage: `Regular JVLSD-FD Delivery available in ${regularMatch.zoneName}.`,
    };
  }

  const outerMatch = KNOWN_AHMEDABAD_OUTER_PINS[pincode];
  const targetLat = customCoords?.lat ?? outerMatch?.lat ?? null;
  const targetLng = customCoords?.lng ?? outerMatch?.lng ?? null;

  let porterDistanceKm: number | null = null;
  let isPorterEligible = false;
  let porterEstimatedFee: number | null = null;

  if (targetLat !== null && targetLng !== null) {
    porterDistanceKm = calculateDistanceKm(
      JVLSD_HUB_ORIGIN.lat,
      JVLSD_HUB_ORIGIN.lng,
      targetLat,
      targetLng
    );
    if (porterDistanceKm <= PORTER_MAX_DISTANCE_KM) {
      isPorterEligible = true;
      porterEstimatedFee = Math.round(40 + porterDistanceKm * 8);
    }
  }

  const fallbackGeo: PincodeGeoInfo = outerMatch ?? {
    pincode,
    locality: pincode.startsWith('380') ? 'Ahmedabad Region' : 'Outside Ahmedabad',
    town: pincode.startsWith('380') ? 'Ahmedabad' : '',
    city: pincode.startsWith('380') ? 'Ahmedabad' : '',
    taluka: '',
    district: pincode.startsWith('380') ? 'Ahmedabad' : '',
    state: pincode.startsWith('38') ? 'Gujarat' : '',
    country: 'India',
    lat: targetLat ?? 0,
    lng: targetLng ?? 0,
  };

  if (isPorterEligible) {
    return {
      pincode,
      isValidFormat: true,
      isAhmedabadRegular: false,
      regularZoneName: null,
      isPorterEligible: true,
      porterDistanceKm,
      porterEstimatedFee,
      porterEligibleCategories: ['vegetables', 'fruits'],
      canTakeSurvey: true,
      geo: fallbackGeo,
      statusMessage: `Regular JVLSD-FD delivery is not yet in ${pincode}, but Vegetable & Fruit supplies are eligible via Porter Delivery (${porterDistanceKm} km from hub, est. ₹${porterEstimatedFee}). You can also complete our survey!`,
    };
  }

  return {
    pincode,
    isValidFormat: true,
    isAhmedabadRegular: false,
    regularZoneName: null,
    isPorterEligible: false,
    porterDistanceKm,
    porterEstimatedFee: null,
    porterEligibleCategories: [],
    canTakeSurvey: true,
    geo: fallbackGeo,
    statusMessage:
      'Thank you for your interest in JVLSD-FD! We are currently operating in selected PIN-code areas of Ahmedabad. However, you can still complete our survey and help us understand the demand in your location.',
  };
}
