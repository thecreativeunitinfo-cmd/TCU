# The Creative Unit (TCU) Website

Official Next.js (App Router), React 19, TypeScript, and Tailwind CSS v4 website for **The Creative Unit (TCU)** — a creative, brand management, digital marketing, and production agency based at 8th Floor Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001, serving Pune, Mumbai, and Nashik.

- **Positioning:** `Creative | Brand Management | Digital Marketing | Production`
- **Tagline:** `"We don't just create content. We create brand experiences."`
- **Official Contact:** `+91 77097 75505` · `thecreativeunit.info@gmail.com`

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static & SSG pre-rendering)
- **UI & Type Safety:** React 19 + TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with design tokens in [app/globals.css](./app/globals.css) — dark obsidian/navy editorial palette (`#070709`, `#0E1016`, `#002157`), rounded-rectangle cards (`rounded-2xl`), pill controls (`rounded-full`), and the 5 TCU stack accents (`#F06522`, `#FF0000`, `#7DCDCB`, `#EAD51B`, `#C600EE`)
- **Fonts:** `Anton`, `Manrope`, and `Instrument Serif` via `next/font/google`
- **Animation:** `motion` (`motion/react` via `MotionProvider` with `reducedMotion="user"`) for route transitions, scroll-progress spectrum bar, kinetic Hero framing, staggered card reveals, and hover micro-lifts + CSS marquees
- **Forms & Validation:** React Hook Form + Zod (client + Server Action validation, honeypot, per-IP rate limiting)
- **Analytics:** GA4 (`@next/third-parties/google`) + Meta Pixel
- **Hosting:** Cloudflare Workers (`@opennextjs/cloudflare` + `wrangler.jsonc`) with custom domain `thecreativeunit.in` (`netlify.toml` retained during transition)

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
  "service": "Performance Marketing",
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

## Tracking Events

Dispatched centrally via [`lib/tracking.ts`](./lib/tracking.ts) and [`components/TrackedLink.tsx`](./components/TrackedLink.tsx):

| Event | GA4 Event | Meta Pixel Event | Trigger |
| --- | --- | --- | --- |
| Enquiry submitted | `generate_lead` | `Lead` | Successful `EnquiryForm` submission |
| Collaborator registered | `collaborator_signup` | `CompleteRegistration` | Successful `JoinForm` submission |
| WhatsApp click | `whatsapp_click` | Custom `whatsapp_click` | Any `wa.me/` link via `<TrackedLink>` |
| Phone click | `phone_click` | Custom `phone_click` | Any `tel:` link via `<TrackedLink>` |
| Case study opened | `view_case` | Custom `view_case` | Visiting `/work/[slug]` |

---

## Repository Structure

- [`app/`](./app/README.md) — App Router pages, Server Actions, `sitemap.ts`, `robots.ts`, and `opengraph-image.tsx` generators
- [`components/`](./components/README.md) — Reusable editorial, media, navigation, and form UI components
- [`content/`](./content/README.md) — Typed site copy, services, client directory, cases, divisions, and collaborator roles
- [`lib/`](./lib/README.md) — Zod schemas, per-IP rate limiter, SEO/OG helpers, tracking, and WhatsApp URL builder
- [`public/`](./public/README.md) — Official TCU logos and visual/reel poster assets
- [`brand-info/`](./brand-info/README.md) — Brand identity, visual systems, services, divisions, clients, and operations pack
- [`doc/`](./doc/README.md) — Product Requirements Document (`TCU Website Update PRD.md`)
- [`DECISIONS.md`](./DECISIONS.md) — Documented source conflicts, defaulted open questions, and `// TODO(decision)` notes

---

## Brand & Content Rules

1. **Phone & WhatsApp:** Use `+91 77097 75505` only. Never publish `+91 98505 11502`.
2. **Clients:** Text names only — never add client logos.
3. **No Public Pricing or Fabricated Proof:** Do not publish rate cards, packages, invented testimonials, statistics, or awards.
4. **Visuals & Placeholders:** Generated editorial imagery lives in `public/images/` (JPGs for Hero/Showreel/Cases where generated; flat dark Swiss-editorial cards for remaining slots). Keep `AI visual by TCU` attribution on AI films and visuals.
5. **Founder Attribution:** `Shubham S. Toke, Founder & Head of Operations`.

---

## Deploying to Cloudflare Workers (and Netlify Transition)

### Cloudflare (`thecreativeunit.in` — Target Production)

Configured via [`wrangler.jsonc`](./wrangler.jsonc) and [`open-next.config.ts`](./open-next.config.ts) using `@opennextjs/cloudflare`:

1. Cloudflare Workers Git integration automatically runs `npm run build` (`next build && opennextjs-cloudflare build --skipNextBuild`) followed by `npx wrangler deploy` (or run `npm run cf:deploy` locally).
2. Local preview: `npm run cf:preview`
3. Configure variables & secrets in Cloudflare:
   - Public vars (`NEXT_PUBLIC_SITE_URL=https://thecreativeunit.in`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`)
   - Worker secrets (`npx wrangler secret put N8N_WEBHOOK_URL`, `npx wrangler secret put N8N_WEBHOOK_SECRET`)
4. Custom domains `thecreativeunit.in` and `www.thecreativeunit.in` are declared in `wrangler.jsonc`.

### Netlify (Current Transition Host)

`netlify.toml` remains configured with `npm run build:next`, `.next` publish directory, and `@netlify/plugin-nextjs` until DNS/traffic is transferred to Cloudflare.
