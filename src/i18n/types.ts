export type Locale = 'fa' | 'en';

export type PageKey =
  | 'home'
  | 'howItWorks'
  | 'mentors'
  | 'relationships'
  | 'growth-partner'
  | 'pricing'
  | 'faq'
  | 'blog'
  | 'contact'
  | 'privacy'
  | 'impressum';

export interface FaqItem {
  q: string;
  a: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface Dictionary {
  brand: string;
  brandLatin: string;
  tagline: string;
  skipToContent: string;

  nav: {
    home: string;
    howItWorks: string;
    mentors: string;
    partners: string;
    relationships: string;
    'growth-partner': string;
    pricing: string;
    blog: string;
    faq: string;
    contact: string;
    privacy: string;
    impressum: string;
    menu: string;
    mainNav: string;
    footerNav: string;
  };

  cta: {
    primary: string;
    compact: string;
    micro: string;
    storeSoon: string;
    appStore: string;
    googlePlay: string;
    comingSoon: string;
    learnMore: string;
    readMore: string;
    seeAllFaq: string;
    backToBlog: string;
    backHome: string;
  };

  meta: Record<PageKey, { title: string; description: string }>;

  hero: {
    eyebrow: string;
    h1a: string;
    h1b: string;
    sub: string;
  };

  problem: {
    eyebrow: string;
    h2: string;
    body: string;
    chips: { from: string; to: string }[];
  };

  how: {
    eyebrow: string;
    h2: string;
    steps: { title: string; body: string }[];
    link: string;
  };

  walkthrough: {
    inviteNote: string;
    inviteLink: string;
    eyebrow: string;
    title: string;
    intro: string;
    preview: string;
    goalLabel: string;
    goal: string;
    choiceLabel: string;
    firstStep: string;
    mentorQuestion: string;
    paths: Record<'solo' | 'friend', { label: string; step: string; question: string }>;
  };

  benefits: {
    eyebrow: string;
    h2: string;
    items: { title: string; body: string }[];
  };

  trust: {
    eyebrow: string;
    h2: string;
    body: string;
    userStory: string;
    mentorCredential: string;
    disclaimer: string;
  };

  faq: {
    eyebrow: string;
    h2: string;
    intro: string;
    items: FaqItem[];
  };

  final: {
    h2: string;
    sub: string;
  };

  form: {
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    invalid: string;
    unavailable: string;
    legalPrefix: string;
    legalLink: string;
  };

  footer: {
    social: string;
    product: string;
    company: string;
    legal: string;
    manageCookies: string;
    language: string;
    rights: string;
    disclaimer: string;
  };

  consent: {
    title: string;
    body: string;
    policyLink: string;
    acceptAll: string;
    rejectAll: string;
    customize: string;
    save: string;
    back: string;
    essential: string;
    essentialBody: string;
    analytics: string;
    analyticsBody: string;
    marketing: string;
    marketingBody: string;
    alwaysOn: string;
  };

  mockups: {
    statusTime: string;
    path: { title: string; subtitle: string; steps: string[]; next: string };
    assessment: { title: string; progress: string; question: string; options: string[] };
    goal: { title: string; subtitle: string; goals: string[]; chosen: string };
    mentor: { title: string; status: string; messages: { from: 'mentor' | 'me'; text: string }[] };
    review: { title: string; week: string; items: { label: string; value: string }[]; next: string };
  };

  pages: {
    howItWorks: {
      h1: string;
      intro: string;
      steps: { title: string; body: string; details: string[] }[];
      differs: { h2: string; body: string };
      cta: string;
    };
    mentors: {
      h1: string;
      intro: string;
      role: { h2: string; body: string; points: string[] };
      matching: { h2: string; body: string };
      standards: { h2: string; items: string[] };
      cardsTitle: string;
      cardName: string;
      cardCredential: string;
      cardFocus: string;
      apply: { h2: string; body: string; cta: string };
    };
    pricing: {
      h1: string;
      intro: string;
      notice: string;
      plans: { name: string; tagline: string; features: string[]; highlight?: boolean }[];
      pricePlaceholder: string;
      perMonth: string;
      earlyAccess: { h2: string; body: string };
    };
    faq: {
      h1: string;
      intro: string;
      groups: { title: string; items: FaqItem[] }[];
      stillQuestions: { h2: string; body: string; cta: string };
    };
    blog: {
      h1: string;
      intro: string;
      publishedOn: string;
      minutesRead: string;
      allPosts: string;
      by: string;
    };
    contact: {
      h1: string;
      intro: string;
      email: { title: string; body: string; placeholder: string };
      mentors: { title: string; body: string };
      press: { title: string; body: string };
      responseNote: string;
    };
    privacy: {
      h1: string;
      updated: string;
      intro: string;
      sections: LegalSection[];
      manageCookies: string;
    };
    impressum: {
      h1: string;
      intro: string;
      sections: LegalSection[];
    };
    notFound: { title: string; body: string };
  };
}
