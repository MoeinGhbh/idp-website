import { fa } from './fa';
import { en } from './en';
import type { Dictionary, Locale, PageKey } from './types';

export type { Dictionary, Locale, PageKey, FaqItem, LegalSection } from './types';

export const locales = ['fa', 'en'] as const satisfies readonly Locale[];
export const defaultLocale: Locale = 'fa';

const dictionaries: Record<Locale, Dictionary> = { fa, en };

export const t = (locale: Locale): Dictionary => dictionaries[locale];

export const dirFor = (locale: Locale): 'rtl' | 'ltr' => (locale === 'fa' ? 'rtl' : 'ltr');

export const otherLocale = (locale: Locale): Locale => (locale === 'fa' ? 'en' : 'fa');

export const ogLocale = (locale: Locale) => (locale === 'fa' ? 'fa_IR' : 'en_US');

export const localeLabel: Record<Locale, string> = { fa: 'فارسی', en: 'English' };

export const routes: Record<PageKey, string> = {
  home: '',
  howItWorks: 'how-it-works',
  mentors: 'mentors',
  relationships: 'relationships',
  'growth-partner': 'growth-partner',
  pricing: 'pricing',
  faq: 'faq',
  blog: 'blog',
  contact: 'contact',
  privacy: 'privacy',
  impressum: 'impressum',
};

/** Builds a locale-aware, trailing-slash path. `fa` is unprefixed; `en` lives under /en/. */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const segments = [locale === defaultLocale ? '' : locale, clean].filter(Boolean);
  return '/' + segments.join('/') + (segments.length ? '/' : '');
}

export const pagePath = (locale: Locale, page: PageKey) => localePath(locale, routes[page]);

/** Returns the same route in the other locale, e.g. /en/pricing/ -> /pricing/. */
export function alternatePath(locale: Locale, currentPath: string): string {
  const stripped = currentPath.replace(/^\/+|\/+$/g, '');
  const withoutPrefix = locale === defaultLocale ? stripped : stripped.replace(/^en(\/|$)/, '');
  return localePath(otherLocale(locale), withoutPrefix);
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en-US').format(value);
}

export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
