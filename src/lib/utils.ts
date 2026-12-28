import type { Language } from '../types/portal';

export function t(lang: Language, hi: string, en: string): string {
  return lang === 'hi' ? hi || en : en || hi;
}

export const NOT_AVAILABLE_EN = 'Official Information Not Available';
export const NOT_AVAILABLE_HI = 'आधिकारिक जानकारी उपलब्ध नहीं';

export function displayValue(val: string | number | null | undefined, lang: Language): string {
  if (val === null || val === undefined || val === '') {
    return lang === 'hi' ? NOT_AVAILABLE_HI : NOT_AVAILABLE_EN;
  }
  return String(val);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatNumberIN(n: number | null | undefined): string {
  if (n === null || n === undefined) return '—';
  return new Intl.NumberFormat('en-IN').format(n);
}

export function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Shri|Smt\.|Prof\.|Late)\s*/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function telHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 3 && digits.length <= 13;
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://bettiahcity.in').replace(/\/$/, '');
export const LAST_VERIFIED_DATE = '2026-12-27';
