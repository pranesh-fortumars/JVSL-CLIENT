export const ADDRESS_LIMITS = {
  flat_or_house: { min: 1, max: 15, label: 'Flat / House / Door No.' },
  block_or_wing: { min: 0, max: 10, label: 'Block / Tower / Wing' },
  floor_no: { min: 0, max: 10, label: 'Floor' },
  society_or_bldg: { min: 2, max: 60, label: 'Society / Apartment / Building' },
  street_road: { min: 2, max: 80, label: 'Street / Road / Landmark' },
  city_state: { min: 2, max: 30, label: 'City / State' },
  pincode: { min: 6, max: 6, label: 'PIN Code' },
} as const;

export const ADDRESS_LABELS = [
  'Home',
  'Permanent Address',
  'Temporary Address',
  'Office',
  "Parents' Home",
  'Other',
] as const;

export type AddressLabel = (typeof ADDRESS_LABELS)[number];

// Allows letters, numbers, spaces, and standard Indian address punctuation (/ - , . #)
const ALLOWED_ADDR_REGEX = /^[a-zA-Z0-9\s/\-,.#]*$/;

export function validateAddressField(
  value: string,
  rule: { min: number; max: number; label: string }
): string | null {
  const trimmed = value.trim();
  if (rule.min > 0 && trimmed.length < rule.min) {
    return `${rule.label} must be at least ${rule.min} character(s).`;
  }
  if (trimmed.length > rule.max) {
    return `${rule.label} cannot exceed ${rule.max} characters.`;
  }
  if (!ALLOWED_ADDR_REGEX.test(trimmed)) {
    const badChars = Array.from(new Set(trimmed.replace(/[a-zA-Z0-9\s/\-,.#]/g, '').split(''))).join(' ');
    return `Some special characters (${badChars}) are not supported in ${rule.label}. Please review the highlighted text before saving.`;
  }
  return null;
}
