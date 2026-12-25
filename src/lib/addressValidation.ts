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

// Converts English/Latin letters to uppercase while preserving Gujarati, Hindi & other Indian scripts
export function toUpperAddress(value: string): string {
  return value.replace(/[a-z]+/g, (m) => m.toUpperCase());
}

// Immediately strips unsupported special characters as the user types and uppercases Latin letters
export function sanitizeAddressInput(value: string): string {
  return toUpperAddress(value.replace(/[^\p{L}\p{M}0-9\s/\-,.#]/gu, ''));
}

// Allows Unicode letters/marks (English + Indian scripts), numbers, spaces, and standard Indian address punctuation (/ - , . #)
const ALLOWED_ADDR_REGEX = /^[\p{L}\p{M}0-9\s/\-,.#]*$/u;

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
    const badChars = Array.from(
      new Set(trimmed.replace(/[\p{L}\p{M}0-9\s/\-,.#]/gu, '').split(''))
    ).join(' ');
    return `Some special characters (${badChars}) are not supported in ${rule.label}. Please review the highlighted text before saving.`;
  }
  return null;
}

export function validateCustomerName(name: string): string | null {
  const trimmed = name.trim();
  if (trimmed.length < 2) return 'Customer name must be at least 2 characters.';
  if (!/^[\p{L}\p{M}\s.'-]+$/u.test(trimmed)) {
    return 'Customer name may only contain letters, spaces, and standard punctuation (. \' -).';
  }
  return null;
}

export function validateMobileNumber(mobile: string): string | null {
  const digits = mobile.replace(/\D/g, '');
  if (!/^[6-9][0-9]{9}$/.test(digits)) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  return null;
}

export function validatePincode(pincode: string): string | null {
  if (!/^[1-9][0-9]{5}$/.test(pincode.trim())) {
    return 'Please enter a valid 6-digit numeric PIN code.';
  }
  return null;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function validateOtp(otp: string): string | null {
  if (!/^[0-9]{4,6}$/.test(otp.trim())) {
    return 'OTP must contain 4 to 6 digits only.';
  }
  return null;
}
