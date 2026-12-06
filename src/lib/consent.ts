/**
 * Google Consent Mode v2 + gated Google Tag Manager loader.
 *
 * - Defaults are pushed as `denied` by the inline <head> script before anything else.
 * - GTM is injected only after the visitor grants at least one optional category.
 * - The decision is persisted in localStorage (essential storage) for 12 months.
 */

export type ConsentState = {
  analytics: boolean;
  marketing: boolean;
  /** Epoch ms of the decision; used to expire the stored choice. */
  decidedAt: number;
  version: number;
};

type Signal = 'granted' | 'denied';

export const CONSENT_STORAGE_KEY = 'raein:consent';
export const CONSENT_VERSION = 2;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const CONSENT_EVENT = 'raein:consentchange';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function getDataLayer(): unknown[] {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/** Pushes a gtag-style command. GTM reads the raw `arguments` object, so a real function is required. */
function gtag(..._args: unknown[]): void {
  // eslint-disable-next-line prefer-rest-params
  getDataLayer().push(arguments);
}

function toSignals(state: Pick<ConsentState, 'analytics' | 'marketing'>): Record<string, Signal> {
  const ads: Signal = state.marketing ? 'granted' : 'denied';
  return {
    analytics_storage: state.analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  };
}

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean' ||
      typeof parsed.decidedAt !== 'number' ||
      Date.now() - parsed.decidedAt > MAX_AGE_MS
    ) {
      return null;
    }
    return parsed as ConsentState;
  } catch {
    return null;
  }
}

function writeConsent(state: ConsentState): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Private mode or disabled storage: consent still applies for this page view. */
  }
}

export function hasAnyConsent(state: ConsentState | null): boolean {
  return !!state && (state.analytics || state.marketing);
}

let gtmLoaded = false;

function loadGtm(containerId: string): void {
  if (gtmLoaded || !/^GTM-[A-Z0-9]{4,}$/.test(containerId)) return;
  gtmLoaded = true;
  getDataLayer().push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(containerId);
  document.head.appendChild(script);
}

export function isGtmLoaded(): boolean {
  return gtmLoaded;
}

/** Applies a decision: updates consent signals, persists, and loads GTM if anything was granted. */
export function applyConsent(choice: Pick<ConsentState, 'analytics' | 'marketing'>, containerId: string): ConsentState {
  const state: ConsentState = { ...choice, decidedAt: Date.now(), version: CONSENT_VERSION };
  const previous = readConsent();
  writeConsent(state);
  gtag('consent', 'update', toSignals(state));

  if (hasAnyConsent(state)) {
    loadGtm(containerId);
  } else if (gtmLoaded) {
    // Tags are already in memory; a reload is the only reliable way to stop them.
    window.fbq?.('consent', 'revoke');
    window.location.reload();
  }

  const previouslyGranted = hasAnyConsent(previous);
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: { state, previouslyGranted } }));
  return state;
}

/** Restores a stored decision on page load without re-prompting. */
export function restoreConsent(containerId: string): ConsentState | null {
  const state = readConsent();
  if (!state) return null;
  gtag('consent', 'update', toSignals(state));
  if (hasAnyConsent(state)) loadGtm(containerId);
  return state;
}

export function onConsentChange(handler: (state: ConsentState) => void): void {
  window.addEventListener(CONSENT_EVENT, (event) => handler((event as CustomEvent<{ state: ConsentState }>).detail.state));
}
