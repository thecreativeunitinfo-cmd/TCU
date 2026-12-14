# `lib/` — Shared Utilities

- `validation.ts` — Zod schemas (`enquirySchema`, `registrationSchema`) shared between browser forms and Server Actions, plus `serviceTitles`, `roleTitles`, and `cityOptions`.
- `rate-limit.ts` — Bounded in-memory per-IP rate limiter (`5` submissions per `10` minutes per action type, pruning expired entries above 250 keys).
- `webhook.ts` — Shared Server Action helpers: `getClientIp()` (prioritizing Cloudflare `cf-connecting-ip`, then `x-forwarded-for` / `x-real-ip`) and `postToN8nWebhook()` (`x-webhook-secret`, `8s` timeout).
- `tracking.ts` — `track()` helper dispatching GA4 `gtag` events and mapped Meta Pixel events (`Lead`, `CompleteRegistration`).
- `seo.ts` — Central per-page SEO & Schema.org module: `buildPageMetadata()` (canonical URLs, deduplicated keywords, `robots` directives, OpenGraph + Twitter image metadata) plus `buildBreadcrumbSchema()`, `buildWebPageSchema()`, `buildServiceSchema()`, `buildCaseStudySchema()`, `buildServicesItemListSchema()`, `buildVideoObjectSchema()`, and `canonicalForPath()`.
- `og.tsx` — `renderTcuOgImage()` (`next/og` `ImageResponse`) for per-section and dynamic `[slug]` 1200×630 PNG share cards.
- `whatsapp.ts` — `buildWhatsAppUrl()` generating prefilled `https://wa.me/917709775505?text=...` URLs.
