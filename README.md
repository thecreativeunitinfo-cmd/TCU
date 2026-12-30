# The Creative Unit (TCU) Website

Official Next.js (App Router), React 19, TypeScript, and Tailwind CSS v4 website for **The Creative Unit (TCU)** — a creative, brand management, digital marketing, and production agency based at 11, A Wing, Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001, serving Pune, Mumbai, Nashik, Jalgaon, and Buldhana.

- **Positioning:** `Creative | Brand Management | Digital Marketing | Production`
- **Tagline:** `"The unit behind your brand."`
- **Official Contact:** `+91 77097 75505` · `thecreativeunit.info@gmail.com`
- **Website Developer:** [Yash Ghodele](https://github.com/yash-ghodele) · [Portfolio](https://yash-ghodele.pages.dev/)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static & SSG pre-rendering)
- **UI & Type Safety:** React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with Brand Kit tokens and custom Brand Kit scrollbar styling (`#f4f7fb` paper track, `#00112c` navy thumb, `#0466d1` hover, `#ee00ae` active) in [app/globals.css](./app/globals.css) — light paper canvas (`#FFFFFF` / `#F4F7FB`), `#00112C` navy body ink and dark anchor bands, `#555555` muted secondary grey, `#0466D1` blue light-ground accent, `#B0FB24` lime dark-band highlight, `#EE00AE` magenta, `14px` bordered cards (`1.5px`), pill controls (`rounded-full`), and the 6 TCU logo-stack accents (`#F06522`, `#FF0101`, `#7DCDCB`, `#EAD51B`, `#EE00AE`, `#C600EE`)
- **Fonts:** `Anton` (Display) and `Montserrat` (Sans 400–800) via `next/font/google`
- **Animation:** `motion` (`motion/react` via `MotionProvider` with `reducedMotion="user"`) for route transitions, scroll-progress spectrum bar, kinetic Hero framing, staggered card reveals, and hover micro-lifts + CSS marquees
- **Forms & Validation:** React Hook Form + Zod (client + Server Action validation, honeypot, per-IP rate limiting)
- **Analytics:** GA4 (`@next/third-parties/google`) + Meta Pixel
- **Hosting:** Cloudflare Workers (`@opennextjs/cloudflare` + `wrangler.jsonc`) for `thecreativeunit.in`

---

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

4. Run verification checks before pushing:

```bash
npx tsc --noEmit
npm run lint
npx prettier --check app components content lib
npm run build   # runs next build + opennextjs-cloudflare build --skipNextBuild
```

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical base URL without trailing slash (defaults to `https://thecreativeunit.in` in `content/site.ts`). |
| `N8N_WEBHOOK_URL` | For Sheet capture | n8n webhook URL receiving `lead` and `collaborator` submissions. |
| `N8N_WEBHOOK_SECRET` | Recommended | Shared secret sent in the `x-webhook-secret` HTTP header. |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 measurement ID (`G-...`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional | Meta Pixel ID for `PageView`, `Lead`, and `CompleteRegistration`. |

> **Fail-safe Lead Handoff:** If `N8N_WEBHOOK_URL` is unset or returns an error, Server Actions log the error on the server and still return the prefilled WhatsApp link (`https://wa.me/917709775505`) so no enquiry is lost.

---

## n8n Webhook Payload Contracts

Both Server Actions send a `POST` request with `Content-Type: application/json` and optional `x-webhook-secret` header:

### Project Enquiry (`type: "lead"`)

```json
{
  "type": "lead",
  "name": "Aarav Deshmukh",
  "phone": "+91 98230 12345",
  "email": "aarav@example.com",
  "service": "Digital & Performance Marketing",
  "city": "Chhatrapati Sambhajinagar",
  "message": "Looking for monthly showroom reels and Meta lead generation.",
  "timestamp": "2026-12-06T09:49:40.295Z",
  "sourcePage": "/contact"
}
```

### Collaborator Registration (`type: "collaborator"`)

```json
{
  "type": "collaborator",
  "name": "Rohan Patil",
  "phone": "+91 98230 54321",
  "role": "Videographers",
  "city": "Pune",
  "portfolioUrl": "https://instagram.com/rohanfilms",
  "availability": "Project-based / Freelance",
  "notes": "Sony FX3 + gimbal",
  "timestamp": "2026-12-06T09:49:40.377Z",
  "sourcePage": "/join"
}
```

---

## Tracking & Per-Page SEO

Dispatched centrally via [`lib/tracking.ts`](./lib/tracking.ts) and [`components/TrackedLink.tsx`](./components/TrackedLink.tsx):

| Event | GA4 Event | Meta Pixel Event | Trigger |
| --- | --- | --- | --- |
| Enquiry submitted | `generate_lead` | `Lead` | Successful `EnquiryForm` submission |
| Collaborator registered | `collaborator_signup` | `CompleteRegistration` | Successful `JoinForm` submission |
| WhatsApp click | `whatsapp_click` | Custom `whatsapp_click` | Any `wa.me/` link via `<TrackedLink>` |
| Phone click | `phone_click` | Custom `phone_click` | Any `tel:` link via `<TrackedLink>` |

Every App Router page uses [`buildPageMetadata()`](./lib/seo.ts) and [`<PageJsonLd />`](./components/PageJsonLd.tsx) to emit:
- Route-specific titles (`<= 60` chars), descriptions (`<= 155` chars), deduplicated local-SEO keywords, `robots` directives (`noindex` on missing dynamic fallback), canonical URLs (`https://thecreativeunit.in/...`), OpenGraph `1200×630` PNG cards (including dynamic `/services/[slug]/opengraph-image`), and Twitter `summary_large_image` cards.
- Structured Schema.org JSON-LD (`LocalBusiness`, `Person` entities for `Shubham S. Toke` and Website Developer `Yash Ghodele`, linked `ImageObject` nodes for all team/founder/studio portraits, and `WebSite` root graph in `JsonLd.tsx`, plus per-route `BreadcrumbList`, `ImageObject`, `Service`, `ItemList`, `VideoObject`, `AboutPage`, `ContactPage`, `CollectionPage`).

---

## Repository Structure

- [`app/`](./app/README.md) — App Router pages, Server Actions, `sitemap.ts`, `robots.ts`, `manifest.ts`, and `opengraph-image.tsx` generators
- [`components/`](./components/README.md) — Reusable editorial, media, navigation, and form UI components
- [`content/`](./content/README.md) — Typed site copy, services, client directory (`9` active + `11` earlier brands), channels, and collaborator roles (`cases.ts` archived locally in gitignored `hidden-content/`)
- [`lib/`](./lib/README.md) — Zod schemas, bounded per-IP rate limiter, Cloudflare IP + n8n webhook helper, SEO/OG helpers, tracking, and WhatsApp URL builder
- [`public/`](./public/README.md) — Official TCU logos, team & founder portraits, and visual/reel poster assets
- [`brand-info/`](./brand-info/README.md) — Brand identity, visual systems, services, social channels, clients, and operations pack
- [`doc/`](./doc/README.md) — Product Requirements Document (`TCU Website Update PRD.md`)
- [`DECISIONS.md`](./DECISIONS.md) — Documented source conflicts, defaulted open questions, and `// TODO(decision)` notes

---

## Brand & Content Rules

1. **Phone & WhatsApp:** Use `+91 77097 75505` only. Never publish `+91 98505 11502`.
2. **Clients:** Text names only — never add client logos. Active brands (`9`) and earlier brands (`11`) live together on `/clients`, while archived case study assets stay out of Git/production in gitignored `hidden-content/`.
3. **No Public Pricing or Fabricated Proof:** Do not publish rate cards, packages, invented testimonials, statistics, or awards.
4. **Visuals & Placeholders:** Daylight editorial imagery generated via Higgsfield (`gpt_image_2_6`) lives in `public/images/` for Hero, Showreel, Studio, Social Channel cards, and Join alongside the Team group photograph and Founder portrait; below-the-fold images/cards and `Footer` logo use lazy loading, and pending reel slots render natively as light-paper Brand Kit `<SteppedStripes />` cards via `ReelPlayer`. Keep `AI visual by TCU` attribution on AI films and visuals.
5. **Founder Attribution:** `Shubham S. Toke, Founder & Head of Operations`.

---

## Deploying to Cloudflare Workers

Configured via [`wrangler.jsonc`](./wrangler.jsonc) (listing both `www.thecreativeunit.in` and `thecreativeunit.in` as `custom_domain: true` routes, plus Worker observability logs/traces) and [`open-next.config.ts`](./open-next.config.ts) using `@opennextjs/cloudflare`:

1. Cloudflare Workers Git integration automatically runs `npm run build` (`next build && opennextjs-cloudflare build --skipNextBuild`) followed by `npx wrangler deploy` (or run `npm run cf:deploy` locally).
2. Local preview: `npm run cf:preview`
3. Configure variables & secrets in Cloudflare Workers:
   - Public vars (`NEXT_PUBLIC_SITE_URL=https://thecreativeunit.in`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`)
   - Worker secrets (`npx wrangler secret put N8N_WEBHOOK_URL`, `npx wrangler secret put N8N_WEBHOOK_SECRET`)
4. If Cloudflare returns `[code: 100117]` during deploy, delete any leftover external `A`/`CNAME` DNS records for `www.thecreativeunit.in` or `thecreativeunit.in` under **Cloudflare Dashboard → DNS → Records** so Wrangler's `custom_domain: true` routes can provision Worker records automatically.
