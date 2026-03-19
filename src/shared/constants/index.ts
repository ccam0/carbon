export const CARD_BRAND_PREFIXES: Record<string, string> = {
  '4': 'visa',
  '5': 'mastercard',
  '34': 'amex',
  '37': 'amex',
  '6': 'discover',
};

export const COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
] as const;

export const MONTHS = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, '0')
);

export const YEARS = Array.from({ length: 12 }, (_, i) =>
  String(new Date().getFullYear() + i)
);

export const SIDEBAR_WIDTH_EXPANDED = 220;
export const SIDEBAR_WIDTH_COLLAPSED = 64;
export const PANEL_WIDTH = 450;
export const MIN_WINDOW_WIDTH = 1024;
export const MIN_WINDOW_HEIGHT = 640;
