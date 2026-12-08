export function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

export function isValidWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function isValidOrderNumber(value: string): boolean {
  return /^MOLI-[A-Z0-9-]+$/i.test(value.trim());
}
