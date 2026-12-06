# The Creative Unit (TCU) Website

Official Next.js (App Router), React 19, TypeScript, and Tailwind CSS v4 website for **The Creative Unit (TCU)** — a creative, brand management, digital marketing, and production agency based in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, serving Pune, Mumbai, and Nashik.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and configure values:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

4. Verification scripts:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical base URL (defaults to `https://thecreativeunit.net.in` in `content/site.ts`). |
| `N8N_WEBHOOK_URL` | For live Sheet capture | n8n webhook endpoint receiving project enquiries (`type: "lead"`) and collaborator registrations (`type: "collaborator"`). |
| `N8N_WEBHOOK_SECRET` | Recommended | Sent as `x-webhook-secret` header on Server Action POSTs to n8n. |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 measurement ID (`G-...`). |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional | Meta Pixel ID for `PageView`, `Lead`, and `CompleteRegistration` events. |

If `N8N_WEBHOOK_URL` is unset or unreachable, the Server Actions log the error on the server and still return the prefilled WhatsApp handoff (`https://wa.me/917709775505`) so no lead is lost.

## Editing Content (`content/`)

All copy, client rosters, cases, services, divisions, and collaborator roles live in typed files inside `content/`:

- `content/site.ts` — Agency positioning, tagline, contact details (`+91 77097 75505`, `thecreativeunit.info@gmail.com`), office address & hours, socials, hero tiles, showreel slot, creative process steps, about page copy, and privacy policy.
- `content/services.ts` — The 8 core service definitions (`/services/[slug]`).
- `content/brands.ts` — Full client directory (text-only names, sectors, Instagram handles, services delivered). **Rule:** Never add client logo fields here.
- `content/cases.ts` — Detailed case studies (`/work/[slug]`) with reel/visual slots.
- `content/divisions.ts` — Four creative divisions + TCU AI Productions showcase details.
- `content/roles.ts` — Eight collaborator roles, 3-step onboarding process, and availability options (`/join`).

Static assets live under `public/`:
- Official TCU logo: `public/assets/logo/tcu.png`
- Editorial visual placeholders, showreel posters, and case covers: `public/images/`

## Deploying to Netlify

`netlify.toml` is preconfigured with `npm run build`, `.next` publish directory, and `@netlify/plugin-nextjs`.

1. Connect the repository to Netlify.
2. Add all environment variables from `.env.example` in **Site configuration → Environment variables**.
3. Deploy from `main` (or preview branches for PRs).
