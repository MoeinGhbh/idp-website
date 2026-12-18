// Explicit profile paths keep platform home pages, short links and redirect
// endpoints from becoming Raein links. Only configure owner-confirmed profiles.
/** @type {Record<'Instagram' | 'Facebook' | 'YouTube' | 'LinkedIn' | 'TikTok' | 'Telegram', [string, RegExp]>} */
const profiles = {
  Instagram: ['instagram.com', /^\/[a-z0-9._]+\/?$/i],
  Facebook: ['facebook.com', /^\/(?:[a-z0-9.]+|people\/[a-z0-9.-]+\/\d+)\/?$/i],
  YouTube: ['youtube.com', /^\/(?:@[\w.-]+|(?:channel|c|user)\/[\w.-]+)\/?$/i],
  LinkedIn: ['linkedin.com', /^\/company\/[\w.-]+\/?$/i],
  TikTok: ['tiktok.com', /^\/@[\w.-]+\/?$/i],
  Telegram: ['t.me', /^\/[a-z][a-z0-9_]+\/?$/i],
};
const reserved = new Set([
  'about', 'accounts', 'events', 'explore', 'help', 'home', 'l.php',
  'login', 'logout', 'privacy', 'profile.php', 'reels', 'search', 'settings',
  'share', 'share.php', 'stories', 'terms', 'watch',
]);

/**
 * @param {Partial<Record<keyof typeof profiles, string | undefined>>} values
 * @returns {{label: string, href: string}[]}
 */
export function officialSocialLinks(values) {
  return Object.entries(profiles).flatMap(([label, [host, path]]) => {
    const raw = values[/** @type {keyof typeof profiles} */ (label)]?.trim();
    if (!raw || !/^https:\/\/[^\s\\]+$/i.test(raw)) return [];
    try {
      const url = new URL(raw);
      if (url.protocol !== 'https:' || url.username || url.password || url.port ||
          (url.hostname !== host && url.hostname !== 'www.' + host)) return [];
      const isFacebookId = label === 'Facebook' && url.pathname === '/profile.php' &&
        /^\d+$/.test(url.searchParams.get('id') ?? '');
      if (!isFacebookId && (!path.test(url.pathname) ||
          reserved.has((url.pathname.split('/')[1] ?? '').toLowerCase()))) return [];
      const id = isFacebookId ? url.searchParams.get('id') : null;
      url.search = '';
      if (id) url.searchParams.set('id', id);
      url.hash = '';
      return [{ label, href: url.href }];
    } catch {
      return [];
    }
  });
}
