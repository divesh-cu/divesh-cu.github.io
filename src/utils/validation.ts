export const LIMITS = {
  name: { min: 2, max: 80 },
  organisation: { min: 2, max: 120 },
  designation: { min: 2, max: 100 },
  phone: { minDigits: 10, maxDigits: 15, maxChars: 20 },
  email: { max: 254 },
  city: { max: 80 },
  message: { max: 1000 },
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_ALLOWED_PATTERN = /^\+?[\d\s()-]+$/;

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 0 &&
    trimmed.length <= LIMITS.email.max &&
    EMAIL_PATTERN.test(trimmed)
  );
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (
    trimmed.length === 0 ||
    trimmed.length > LIMITS.phone.maxChars ||
    !PHONE_ALLOWED_PATTERN.test(trimmed)
  ) {
    return false;
  }

  const digitCount = trimmed.replace(/\D/g, '').length;
  return (
    digitCount >= LIMITS.phone.minDigits &&
    digitCount <= LIMITS.phone.maxDigits
  );
}

export function isLengthBetween(value: string, min: number, max: number): boolean {
  const length = value.trim().length;
  return length >= min && length <= max;
}

export function isWithinMaxLength(value: string, max: number): boolean {
  return value.trim().length <= max;
}
