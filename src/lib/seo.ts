import type { FaqItem, Locale } from '@/i18n';

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function mobileAppJsonLd(opts: { name: string; description: string; url: string; locale: Locale; waitlistUrl: string }) {
  return {
    '@type': 'MobileApplication',
    name: opts.name,
    alternateName: 'Raein',
    description: opts.description,
    url: opts.url,
    inLanguage: opts.locale,
    // TODO before launch: set the final category and add price/priceCurrency once announced.
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS, Android',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/PreOrder',
      url: opts.waitlistUrl,
    },
  };
}

export function organizationJsonLd(opts: { name: string; url: string; logo: string }) {
  return {
    '@type': 'Organization',
    name: opts.name,
    url: opts.url,
    logo: opts.logo,
  };
}

export function articleJsonLd(opts: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  locale: Locale;
  author: string;
  publisher: string;
  image: string;
}) {
  return {
    '@type': 'BlogPosting',
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: opts.locale,
    image: opts.image,
    author: { '@type': 'Organization', name: opts.author },
    publisher: { '@type': 'Organization', name: opts.publisher },
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Serialises JSON-LD safely for inline <script> usage. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/-->/g, '--\\u003e');
}
