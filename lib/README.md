# `lib/` — Shared Utilities

- `validation.ts` — Zod schemas (`enquirySchema`, `registrationSchema`) shared between browser forms and Server Actions, plus `serviceTitles`, `roleTitles`, and `cityOptions`.
- `rate-limit.ts` — In-memory per-IP rate limiter (`5` submissions per `10` minutes per action type).
- `tracking.ts` — `track()` helper dispatching GA4 `gtag` events and mapped Meta Pixel events (`Lead`, `CompleteRegistration`).
- `seo.ts` — Central per-page SEO & Schema.org module: `buildPageMetadata()` (canonical URLs, deduplicated keywords, `robots` directives, OpenGraph + Twitter image metadata) plus `buildBreadcrumbSchema()`, `buildWebPageSchema()`, `buildServiceSchema()`, `buildCaseStudySchema()`, `buildServicesItemListSchema()`, and `canonicalForPath()`.
- `og.tsx` — `renderTcuOgImage()` (`next/og` `ImageResponse`) for per-section and dynamic `[slug]` 1200×630 PNG share cards.
- `whatsapp.ts` — `buildWhatsAppUrl()` generating prefilled `https://wa.me/917709775505?text=...` URLs.
