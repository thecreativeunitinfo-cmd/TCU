# `app/` — Routes, Server Actions & Metadata

All marketing pages are pre-rendered as static HTML (`○ Static` or `● SSG` via `generateStaticParams`).

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `page.tsx` | Home (Typography-led Hero with kinetic spectrum motion, Agency Showreel, Services, Sectors, Name Marquee, 2-card Selected Work spotlight, 5 Steps, compact Divisions, Collaborator band, CTA, legacy `#hash` redirects) |
| `/about` | `about/page.tsx` | Philosophy, 3 pillars, Chhatrapati Sambhajinagar studio visual, Founder profile |
| `/services` | `services/page.tsx` | All 8 core services |
| `/services/[slug]` | `services/[slug]/page.tsx` | Service detail, sub-services, delivery workflow, related cases, preset `/contact?service=` link |
| `/work` | `work/page.tsx` | Sector & service filterable showcase + compact brand retainer list |
| `/work/[slug]` | `work/[slug]/page.tsx` | Case study detail (`view_case` tracking, services delivered, reel slots, Instagram link) |
| `/clients` | `clients/page.tsx` | Text-only client directory grouped by sector |
| `/divisions` | `divisions/page.tsx` | 4 divisions (`The Creative Unit`, `Inside TCU`, `Unfiltered TCU`, `TCU AI Productions`) |
| `/divisions/ai-productions` | `divisions/ai-productions/page.tsx` | 45-second Marathi historical film showreel slot + AI capabilities |
| `/join` | `join/page.tsx` | 8 collaborator roles, 3-step onboarding, `JoinForm` |
| `/contact` | `contact/page.tsx` | Studio channels, embedded Google Map, GBP link, `EnquiryForm` |
| `/privacy` | `privacy/page.tsx` | Data collection, n8n/Sheet usage, analytics, and deletion requests |
| 404 | `not-found.tsx` | Styled not-found page |

## Layout, Route Transitions & Server Actions

- `layout.tsx` — Root shell wrapping the app in `MotionProvider` (`MotionConfig reducedMotion="user"`), Google Fonts (`Anton`, `Manrope`, `Instrument Serif`), `Nav`, `Footer`, `WhatsAppFab`, `FirstVisitLoader`, `JsonLd`, and `AnalyticsScripts`.
- `template.tsx` — Subtle route-entry transition on navigation.
- `actions/submit-enquiry.ts` — Validates lead form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "lead"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `actions/submit-registration.ts` — Validates collaborator form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "collaborator"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `sitemap.ts` & `robots.ts` — Dynamic XML sitemap and `robots.txt` built from `SITE_URL`.
- `**/opengraph-image.tsx` — Section Open Graph PNG generators using `lib/og.tsx`.
