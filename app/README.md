# `app/` — Routes, Server Actions & Metadata

All marketing pages are pre-rendered as static HTML (`○ Static` or `● SSG` via `generateStaticParams`).

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `page.tsx` | Home (Asymmetric light-theme Hero with Higgsfield studio visual & `SteppedStripes`, Agency Showreel, `Services 2026` 13-card grid, Sectors, `#00112C` Name Marquee band, 3-card Selected Work spotlight, 5 Steps, Divisions, Collaborator band, navy CTA, legacy `#hash` redirects) |
| `/about` | `about/page.tsx` | Philosophy, navy Vision card, 3 pillars, daylight Chhatrapati Sambhajinagar studio visual, Founder profile |
| `/services` | `services/page.tsx` | All 13 `Services 2026` capabilities (`01`–`13`) |
| `/services/[slug]` | `services/[slug]/page.tsx` | Service detail, sub-services, delivery workflow, related cases (with `legacySlugs` static alias support) |
| `/work` | `work/page.tsx` | Sector & service filterable showcase + compact brand retainer list |
| `/work/[slug]` | `work/[slug]/page.tsx` | Case study detail (`view_case` tracking, services delivered, light reel slots, Instagram link) |
| `/clients` | `clients/page.tsx` | Text-only client directory grouped by sector |
| `/divisions` | `divisions/page.tsx` | 4 divisions (`The Creative Unit`, `Inside TCU`, `Unfiltered TCU`, `TCU AI Productions`) |
| `/divisions/ai-productions` | `divisions/ai-productions/page.tsx` | 45-second Marathi historical film showreel slot + AI capabilities |
| `/join` | `join/page.tsx` | 8 collaborator roles, 3-step onboarding, `JoinForm` |
| `/contact` | `contact/page.tsx` | Studio channels, embedded Google Map, GBP link, `EnquiryForm` |
| `/privacy` | `privacy/page.tsx` | Data collection, n8n/Sheet usage, analytics, and deletion requests |
| 404 | `not-found.tsx` | Light-paper 404 page with 6-layer Brand Kit spectrum rule |

## Layout, Icons, Transitions & Server Actions

- `layout.tsx` — Root shell wrapping the app in `MotionProvider` (`MotionConfig reducedMotion="user"`), Google Fonts (`Anton` + `Montserrat`), `Nav`, `Footer`, `WhatsAppFab`, `FirstVisitLoader`, `JsonLd`, and `AnalyticsScripts`.
- `favicon.ico`, `icon.png`, `apple-icon.png` — Multi-size favicon and app icons generated from the official square emblem.
- `template.tsx` — Subtle route-entry transition on navigation.
- `actions/submit-enquiry.ts` — Validates lead form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "lead"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `actions/submit-registration.ts` — Validates collaborator form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "collaborator"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `sitemap.ts` & `robots.ts` — Dynamic XML sitemap and `robots.txt` built from `SITE_URL`.
- `**/opengraph-image.tsx` — Section Open Graph PNG generators using `lib/og.tsx`.
