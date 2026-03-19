import type { CardBrand } from '@shared/types';

export function detectCardBrand(cardNumber: string): CardBrand | null {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!cleaned) return null;

  if (cleaned.startsWith('4')) return 'visa';
  if (cleaned.startsWith('5')) return 'mastercard';
  if (cleaned.startsWith('34') || cleaned.startsWith('37')) return 'amex';
  if (cleaned.startsWith('6')) return 'discover';
  return null;
}

export function validateLuhn(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!/^\d+$/.test(cleaned) || cleaned.length < 13) return false;

  let sum = 0;
  let alternate = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let n = parseInt(cleaned[i], 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }

  return sum % 10 === 0;
}

export function formatCardNumber(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\D/g, '');
  const brand = detectCardBrand(cleaned);

  if (brand === 'amex') {
    // Amex: 4-6-5 grouping
    return cleaned.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3').trim();
  }
  // Default: groups of 4
  return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

export function maskCardNumber(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (cleaned.length < 4) return cleaned;
  return `•••• ${cleaned.slice(-4)}`;
}
