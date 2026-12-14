/**
 * Campaign attribution.
 *
 * Captures UTM / click identifiers from the landing URL, keeps them for the
 * browser session, and exposes them to forms and analytics events.
 * Storage is first-party and session-scoped; nothing leaves the browser here.
 */

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = 'raein:utm';
const MAX_LENGTH = 200;

function readStorage(): UtmParams {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return sanitize(parsed);
  } catch {
    return {};
  }
}

function writeStorage(params: UtmParams): void {
  try {
    if (Object.keys(params).length === 0) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  } catch {
    /* Storage may be disabled; link decoration below still carries the values. */
  }
}

function sanitize(input: unknown): UtmParams {
  if (!input || typeof input !== 'object') return {};
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = (input as Record<string, unknown>)[key];
    if (typeof value === 'string' && value.trim()) out[key] = value.trim().slice(0, MAX_LENGTH);
  }
  return out;
}

export function fromSearch(search: string): UtmParams {
  const query = new URLSearchParams(search);
  const out: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = query.get(key);
    if (value) out[key] = value;
  }
  return sanitize(out);
}

let cache: UtmParams | null = null;

/** Captures params from the current URL (first touch in the session wins) and returns the active set. */
export function captureUtm(): UtmParams {
  if (cache) return cache;
  const stored = readStorage();
  const incoming = fromSearch(window.location.search);
  // A fresh ad click should override stale params from an earlier visit in the same tab.
  const merged = Object.keys(incoming).length ? incoming : stored;
  writeStorage(merged);
  cache = merged;
  return merged;
}

export function getUtm(): UtmParams {
  return cache ?? captureUtm();
}

/** Fills hidden inputs named after each UTM key inside the given form. */
export function hydrateForm(form: HTMLFormElement, params: UtmParams = getUtm()): void {
  if (form.dataset.skipAttribution === 'true') return;
  for (const key of UTM_KEYS) {
    let input = form.querySelector<HTMLInputElement>(`input[name="${key}"]`);
    const value = params[key];
    if (!value) {
      input?.remove();
      continue;
    }
    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      form.append(input);
    }
    input.value = value;
  }
}

/** Keeps attribution through internal navigation even when sessionStorage is unavailable. */
export function decorateInternalLinks(params: UtmParams = getUtm()): void {
  const entries = Object.entries(params) as [UtmKey, string][];
  if (!entries.length) return;
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    if (link.dataset.noUtm !== undefined) return;
    let url: URL;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.hash && url.pathname === window.location.pathname) return;
    for (const [key, value] of entries) if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    link.href = url.href;
  });
}
