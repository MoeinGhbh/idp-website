# Raein (رائین) — marketing website

Static, bilingual (Persian RTL default, English at `/en/`) marketing site built with **Astro 7 + TypeScript (strict) + Tailwind CSS v4**. Optimised for paid mobile traffic with a single primary conversion: **waitlist signup**.

```bash
npm ci          # install
npm run dev     # local dev server
npm run check   # astro check (type-check .astro/.ts, enforces both locale dictionaries)
npm run build   # static output in dist/
npm run preview # serve dist/ locally
```

## Structure

```
src/
├─ i18n/            fa.ts / en.ts dictionaries (typed by types.ts) + path helpers
├─ lib/             consent.ts (Consent Mode v2 + GTM gate), utm.ts, analytics.ts, seo.ts, blog.ts
├─ layouts/         BaseLayout (head, header, footer, consent banner, client script), LegalLayout
├─ components/      shared UI; landing/ = landing sections; pages/ = full page bodies shared by both locales
├─ content/blog/    fa/*.md and en/*.md (Content Collection, schema in content.config.ts)
└─ pages/           thin routes: *.astro (fa) and en/*.astro (en) just render a pages/ component
public/fonts/       self-hosted Vazirmatn + Inter variable fonts (OFL) — no external font requests
```

Routes: `/`, `/how-it-works/`, `/mentors/`, `/pricing/`, `/faq/`, `/blog/`, `/blog/[slug]/`, `/contact/`, `/privacy/`, `/impressum/` — each mirrored under `/en/`. `sitemap-index.xml` (with hreflang alternates) and `robots.txt` are generated at build time.

## Environment variables

Copy `.env.example` to `.env` (or set in the build environment).

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Production origin. Drives canonical URLs, hreflang, Open Graph and the sitemap. |
| `PUBLIC_GTM_ID` | Google Tag Manager container (`GTM-XXXXXXX`). The container is **only** injected after consent. |
| `PUBLIC_WAITLIST_ENDPOINT` | POST endpoint for the waitlist form (prefer same-origin). Must return 2xx only after the email is durably stored. Validate, rate-limit and de-duplicate server-side. |
| `PUBLIC_CONTACT_EMAIL` | Inbox shown on the contact page. Until set, a `[PLACEHOLDER]` tag is rendered. |

### Official social profiles

Set any of `PUBLIC_INSTAGRAM_URL`, `PUBLIC_FACEBOOK_URL`, `PUBLIC_YOUTUBE_URL`,
`PUBLIC_LINKEDIN_URL`, `PUBLIC_TIKTOK_URL`, and `PUBLIC_TELEGRAM_URL` in the
site build environment, then rebuild. Use only confirmed official Raein public
profile, page, or channel URLs, not a personal handle, platform homepage,
tracking link, or guessed address. Blank and invalid values are hidden, and the
footer section is omitted when none are configured. These are plain outbound
links with no embedded feeds, pixels, or tracking parameters. Check the footer
on both `/` and `/en/` after any change. Test URL filtering with
`node --test tests/social-links.test.mjs`.

### Waitlist request shape

`multipart/form-data` with `email`, `locale` (`fa`/`en`), `website` (honeypot — must be empty) and, when present in the session, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`.

## Consent Mode v2 + tracking flow

1. An inline script in `<head>` sets `dataLayer` and pushes `consent default` with all four signals (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`) as `denied`.
2. `lib/utm.ts` captures UTM / click IDs from the landing URL, stores them in `sessionStorage` (`raein:utm`), fills hidden inputs on every waitlist form and decorates internal links so attribution survives the FA ⇄ EN switch even without storage.
3. `lib/consent.ts` reads the stored decision (`localStorage` key `raein:consent`, 12-month expiry). No decision → the banner opens. **GTM is not loaded** until at least one optional category is granted.
4. Banner actions: *Accept all* / *Reject non-essential* / *Customize* (Analytics ↔ `analytics_storage`; Marketing ↔ `ad_storage` + `ad_user_data` + `ad_personalization`). Any grant → `consent update` → `gtm.js` injected. Reject after a grant → signals set to denied, `fbq('consent','revoke')` and a reload so already-loaded tags stop.
5. Footer **Manage cookies** (and the button on the privacy page) reopen the banner with the current choice pre-filled.

### Data layer events (`src/lib/analytics.ts`)

Events are pushed only when GTM is loaded (i.e. after consent); every event carries `attribution` (stored UTMs), `page_locale` and `page_path`. Email and other PII never enter the data layer.

| Event | When | GTM mapping (configure in the container) |
| --- | --- | --- |
| `cta_click` | Any `[data-cta]` element clicked (`cta_placement`, `cta_label`, `cta_target`) | GA4 event |
| `generate_lead` | Waitlist endpoint returned 2xx (`method=waitlist`, `lead_locale`) | GA4 `generate_lead`, Google Ads conversion, Meta `Lead` |
| `sign_up` | Reserved for in-app/web account creation (`method`) | GA4 `sign_up` |
| `purchase` | Dispatch `window.dispatchEvent(new CustomEvent('raein:purchase', { detail: { transaction_id, value, currency } }))` **after backend confirmation**; de-duplicated by `transaction_id` | GA4 `purchase` (reads `ecommerce`), Google Ads purchase conversion, Meta `Purchase` |

In GTM: require `analytics_storage` for GA4 tags; require `ad_storage` + `ad_user_data` + `ad_personalization` for Google Ads and Meta Pixel tags. Create Data Layer Variables for `attribution.utm_source` etc. if a destination needs them.

## Pre-launch checklist

- [ ] Set `SITE_URL`, `PUBLIC_GTM_ID`, `PUBLIC_WAITLIST_ENDPOINT`, `PUBLIC_CONTACT_EMAIL`.
- [ ] Replace every `[PLACEHOLDER: …]` (search the `src/i18n` dictionaries): mentor names/credentials, verified user stories, prices, privacy-policy and Impressum details.
- [ ] Replace the illustrative phone mockups (`components/PhoneMockup.astro`) with approved app screenshots.
- [ ] Add `offers.price` / `priceCurrency` to the `MobileApplication` JSON-LD in `lib/seo.ts` once pricing is public; swap the "Coming soon" store badges for real store links.
- [ ] In GTM, add GA4, Google Ads conversion and Meta Pixel tags with the consent requirements above.
- [ ] Verify with a rejected session that **no** request reaches Google or Meta; then use GTM Preview and Meta Test Events to confirm `generate_lead` after a real signup, including after a language switch.
- [ ] Run Lighthouse (mobile) on `/` and `/en/` — target ≥ 95 performance.

## Design skills (`.agents/skills/`)

Agent skills installed with `npx skills add <repo> --agent github-copilot`; Copilot picks them up automatically in this workspace. They are excluded from Tailwind's source scan in `global.css` (`@source not`).

| Skill | Source | Use here |
| --- | --- | --- |
| `hallmark` | `nutlope/hallmark` | `node .agents/skills/hallmark/scripts/sloplint.mjs src --genre editorial --render --url http://localhost:4321/ --url http://localhost:4321/en/` audits the built pages (needs `npm run preview`, Chrome and a global `puppeteer-core`). `--before` / `--kept` prove a restyle dropped no link, field or heading. |
| `unslop` | `heydamir/unslop` | Polish pass for existing screens; its `references/rtl.md` rules (no letter-spacing or italic on Persian, 1.3+ heading leading, one digit system, logical properties) are the house rules for the FA locale. |
| `21st`, `21st-*` | `21st-dev/claude-code-plugin` | `npx -y @21st-dev/cli check <paths>` for an offline UI lint; `find` for layout references (React components themselves are not used — this site ships no framework). |
| `hairline-create` / `hairline-adopt` | `lucasmarkes/hairline` | Builds a standalone interactive line figure (e.g. from `public/mark.svg`) as a single HTML file for pitches/social. Not embedded: its engine (~30 KB JS) would break the JS budget below. |
| `astryx` | `meta/astryx` (CLI `@astryxdesign/cli`) | Reference only. Astryx is a React 19 component library; the skill itself says to keep an existing non-Astryx stack. |

## Notes

- Type runs on three weights only (400 body, 500 labels/buttons, 700 headings). On the FA locale, `global.css` zeroes every `tracking-*` utility and raises heading line-height to 1.3: Persian letters join, so they must never be tracked, and Vazirmatn's dots need the room.
- No blurred colour washes, hue gradients, uppercase tracked labels or em dashes in marketing copy; the only decoration is the `.bg-grain` dot pattern. Legal, consent and `<title>` text is left exactly as written.
- Interactivity (consent banner, waitlist form, reveal animations, CTA tracking) ships as one small vanilla `<script>` bundle (~7 KB); no UI framework is loaded. The FAQ accordion is native `<details>`.
- All layout uses CSS logical properties (`ms-/me-/ps-/pe-/start-/end-`) so components mirror automatically between RTL and LTR.
- Reveal animations honour `prefers-reduced-motion` and never hide content without JavaScript; the hero is never animated so LCP is unaffected. Lighthouse occasionally samples a card mid-fade and reports a contrast "failure" on inner pages — it is a timing artefact of the 300 ms fade, not a real contrast issue (all text passes 4.5:1 at full opacity).
- Raein is positioned as a personal-growth/mentorship tool, **not** a medical or mental-health service; keep copy free of health claims, invented testimonials, ratings or user counts.
