# `app/` — Routes, Server Actions & Metadata

All marketing pages are pre-rendered as static HTML (`○ Static` or `● SSG` via `generateStaticParams`).

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `page.tsx` | Home (Asymmetric light-theme Hero with `3:4` portrait studio photo & `.tcu-offset-magenta`, Agency Showreel, `Services 2026` 4-col desktop / mobile numbered cards + Custom Retainer CTA, compact Sector pills, `#00112C` Name Marquee band, 3-card Selected Work spotlight with mobile swipe, 5 Steps, 4-col Creative Divisions, Collaborator band, 6-colour transition stripe, full-bleed navy CTA) |
| `/about` | `about/page.tsx` | Philosophy, navy Vision card, 3 pillars, daylight Chhatrapati Sambhajinagar studio visual, Founder profile |
| `/services` | `services/page.tsx` | All 13 `Services 2026` capabilities with interactive category filters, deliverable checklists, 5-step cadence, and custom retainer CTA |
| `/services/[slug]` | `services/[slug]/page.tsx` | Service detail, sub-services, delivery workflow, related cases (with `legacySlugs` static alias support) |
| `/work` | `work/page.tsx` | Portfolio KPI strip, Featured Case Studies grid (`.tcu-offset-magenta` lead card), and Brand Retainer Profiles directory |
| `/work/[slug]` | `work/[slug]/page.tsx` | Case study detail (`view_case` tracking, services delivered, light reel slots, Instagram link) |
| `/clients` | `clients/page.tsx` | Sector quick-jump bar, Featured Case Study strip, and alternating text-only client directory grouped by sector |
| `/divisions` | `divisions/page.tsx` | 4 divisions (`The Creative Unit`, `Inside TCU`, `Unfiltered TCU`, `TCU AI Productions`) |
| `/divisions/ai-productions` | `divisions/ai-productions/page.tsx` | 45-second Marathi historical film showreel slot + AI capabilities |
| `/join` | `join/page.tsx` | Daylight studio crew visual split, 8 click-to-select collaborator discipline cards synced to `JoinForm`, and 3-step onboarding |
| `/contact` | `contact/page.tsx` | Mobile-first EnquiryForm workspace with quick-pick city/service pills, click-to-copy studio channels, embedded Naralibag Map, GBP link |
| `/privacy` | `privacy/page.tsx` | Data collection, n8n/Sheet usage, analytics, and deletion requests |
| 404 | `not-found.tsx` | Light-paper 404 page with 6-layer Brand Kit spectrum rule |

## Layout, Icons, Transitions & Server Actions

- `layout.tsx` — Root shell wrapping the app in `MotionProvider` (`MotionConfig reducedMotion="user"`), Google Fonts (`Anton` + `Montserrat`), `Nav`, `Footer`, `WhatsAppFab`, `FirstVisitLoader`, `JsonLd`, and `AnalyticsScripts`.
- `favicon.ico`, `icon.png`, `apple-icon.png` — Multi-size favicon and app icons generated from the official square emblem.
- `template.tsx` — Subtle route-entry transition on navigation.
- `actions/submit-enquiry.ts` — Validates lead form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "lead"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `actions/submit-registration.ts` — Validates collaborator form with Zod, traps honeypot, checks per-IP rate limit, posts `type: "collaborator"` to `N8N_WEBHOOK_URL`, returns prefilled WhatsApp URL.
- `sitemap.ts` & `robots.ts` — Dynamic XML sitemap and `robots.txt` built from `SITE_URL`.
- `**/opengraph-image.tsx` — Section and dynamic `[slug]` Open Graph `1200×630` PNG generators using `lib/og.tsx`.
- Per-page SEO — Every route invokes `buildPageMetadata()` (`canonical`, `keywords`, `robots`, OpenGraph/Twitter image sync) and embeds structured JSON-LD (`BreadcrumbList` + page-specific Schema.org entities) via `<PageJsonLd />`.
