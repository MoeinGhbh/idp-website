/**
 * Typed dataLayer helpers.
 *
 * Every event is bundled with the stored campaign parameters so GTM can map
 * them to GA4 / Google Ads / Meta without extra variables. Events are pushed
 * only once the visitor has granted consent and GTM is loaded; otherwise they
 * are dropped (never queued) so nothing fires retroactively.
 */
import { getDataLayer, isGtmLoaded } from './consent';
import { getUtm, type UtmParams } from './utm';

export type CtaPlacement =
  | 'header'
  | 'hero'
  | 'how_it_works'
  | 'walkthrough'
  | 'pricing'
  | 'final'
  | 'store_badge'
  | 'mobile_menu'
  | (string & {});

export interface CtaClickEvent {
  event: 'cta_click';
  cta_placement: CtaPlacement;
  cta_label: string;
  cta_target?: string;
}

export interface GenerateLeadEvent {
  event: 'generate_lead';
  method: 'waitlist';
  lead_locale: string;
}

export interface SignUpEvent {
  event: 'sign_up';
  method: string;
}

export interface PurchaseEvent {
  event: 'purchase';
  ecommerce: {
    transaction_id: string;
    value: number;
    currency: string;
    items?: { item_id: string; item_name: string; price: number; quantity: number }[];
  };
}

export type AnalyticsEvent = CtaClickEvent | GenerateLeadEvent | SignUpEvent | PurchaseEvent;

type WithAttribution<T> = T & { attribution: UtmParams; page_locale: string; page_path: string };

function push<T extends AnalyticsEvent>(payload: T): boolean {
  if (!isGtmLoaded()) return false;
  const enriched: WithAttribution<T> = {
    ...payload,
    attribution: getUtm(),
    page_locale: document.documentElement.lang,
    page_path: window.location.pathname,
  };
  if (payload.event === 'purchase') getDataLayer().push({ ecommerce: null });
  getDataLayer().push(enriched);
  return true;
}

export function trackCtaClick(placement: CtaPlacement, label: string, target?: string): boolean {
  return push({ event: 'cta_click', cta_placement: placement, cta_label: label, cta_target: target });
}

/** Waitlist signup = lead. Fire only after the endpoint confirms (2xx). */
export function trackGenerateLead(locale: string): boolean {
  return push({ event: 'generate_lead', method: 'waitlist', lead_locale: locale });
}

/** Reserved for account creation inside the app / web flow. */
export function trackSignUp(method: string): boolean {
  return push({ event: 'sign_up', method });
}

const recordedPurchases = new Set<string>();

/** Fire only after a backend-confirmed order. Deduplicated by transaction_id for this page lifetime. */
export function trackPurchase(order: PurchaseEvent['ecommerce']): boolean {
  if (
    !order.transaction_id ||
    !Number.isFinite(order.value) ||
    order.value < 0 ||
    !/^[A-Z]{3}$/.test(order.currency) ||
    recordedPurchases.has(order.transaction_id)
  ) {
    return false;
  }
  recordedPurchases.add(order.transaction_id);
  return push({ event: 'purchase', ecommerce: order });
}

/** Wires every element with data-cta="placement" to trackCtaClick. */
export function bindCtaTracking(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-cta]').forEach((element) => {
    if (element.dataset.ctaBound) return;
    element.dataset.ctaBound = '1';
    element.addEventListener('click', () => {
      const label = (element.getAttribute('aria-label') || element.textContent || '').trim().slice(0, 80);
      const target = element instanceof HTMLAnchorElement ? element.getAttribute('href') ?? undefined : undefined;
      trackCtaClick(element.dataset.cta || 'unknown', label, target);
    });
  });
}

/** Checkout integrations dispatch `raein:purchase` with the order in `detail`. */
export function bindPurchaseEvents(): void {
  window.addEventListener('raein:purchase', (event) => {
    const detail = (event as CustomEvent<Partial<PurchaseEvent['ecommerce']>>).detail;
    if (!detail || typeof detail.transaction_id !== 'string' || typeof detail.value !== 'number' || typeof detail.currency !== 'string') return;
    trackPurchase({ transaction_id: detail.transaction_id, value: detail.value, currency: detail.currency, items: detail.items });
  });
}
