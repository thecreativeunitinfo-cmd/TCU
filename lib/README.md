# `lib/` — Shared Utilities

- `validation.ts` — Zod schemas (`enquirySchema`, `registrationSchema`) shared between browser forms and Server Actions, plus `serviceTitles`, `roleTitles`, and `cityOptions`.
- `rate-limit.ts` — Bounded in-memory per-IP rate limiter (`5` submissions per `10` minutes per action type, pruning expired entries above 250 keys).
- `webhook.ts` — Shared Server Action helpers: `getClientIp()` (prioritizing Cloudflare `cf-connecting-ip`, then `x-forwarded-for` / `x-real-ip`) and `postToN8nWebhook()` (`x-webhook-secret`, `8s` timeout).
- `tracking.ts` — `track()` helper dispatching GA4 `gtag` events and mapped Meta Pixel events (`Lead`, `CompleteRegistration`).
- `seo.ts` — Central per-page SEO & Schema.org module: `CORE_SEO_KEYWORDS` (`The Creative Unit`, `the creative unit`, `TCU`, `tcu`, `Shubham S. Toke`, `Shubham S Toke`, `Shubham Toke`, `Yash Ghodele`, `Mixtape Club`, regional terms, plus all `brands[].name` partner brands), `buildPageMetadata()` (canonical URLs, deduplicated keywords, `robots` directives, `og:image:secure_url` / `type` / `1200×630` OpenGraph defaults + Twitter card metadata) plus `buildBreadcrumbSchema()`, `buildWebPageSchema()`, `buildServiceSchema()`, `buildServicesItemListSchema()`, `buildVideoObjectSchema()`, and `canonicalForPath()`.
- `og.tsx` — `renderTcuOgImage()` (`next/og` `ImageResponse`) generating lightweight `1200×630` PNG share cards for WhatsApp and social apps featuring TCU's top 6-colour ribbon, signature Magenta/Purple offset plates, official `tcu-logo-dark.png` & `tcu-icon.png` emblem, `www.thecreativeunit.in`, and contrast `#00112C` panel.
- `whatsapp.ts` — `buildWhatsAppUrl()` generating prefilled `https://wa.me/917709775505?text=...` URLs.
