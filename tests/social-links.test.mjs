import { deepEqual } from 'node:assert/strict';
import { test } from 'node:test';
import { officialSocialLinks } from '../src/lib/social-links.mjs';

test('unconfigured or invalid channels are omitted', () => {
  deepEqual(officialSocialLinks({}), []);
  deepEqual(officialSocialLinks({
    Instagram: ' ',
    Facebook: 'https://facebook.com/l.php?u=https://example.com',
    YouTube: 'https://youtube.com/',
    LinkedIn: 'https://linkedin.com.example.com/company/example',
    TikTok: 'https://user@tiktok.com/@example',
    Telegram: 'http://t.me/example',
  }), []);
  deepEqual(officialSocialLinks({ Instagram: 'javascript:alert(1)' }), []);
});

test('accepts supported profiles, strips tracking, and preserves Facebook numeric page ID', () => {
  deepEqual(officialSocialLinks({
    Instagram: ' https://www.instagram.com/example/?igsh=abc#top ',
    Facebook: 'https://www.facebook.com/profile.php?id=12345&fbclid=abc',
    YouTube: 'https://www.youtube.com/@example',
    LinkedIn: 'https://www.linkedin.com/company/example',
    TikTok: 'https://www.tiktok.com/@example',
    Telegram: 'https://t.me/example',
  }), [
    { label: 'Instagram', href: 'https://www.instagram.com/example/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=12345' },
    { label: 'YouTube', href: 'https://www.youtube.com/@example' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/example' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@example' },
    { label: 'Telegram', href: 'https://t.me/example' },
  ]);
});
