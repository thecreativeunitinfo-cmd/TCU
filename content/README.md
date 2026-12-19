# `content/` — Typed Agency Data & Copy

Edit files in this folder to update website copy, services, clients, channels, or collaborator roles without touching component JSX.

## Files

- `site.ts` — Agency identity, positioning, official tagline (`"The unit behind your brand."`), Brand Kit dark/light logo paths, founder details, phone/WhatsApp (`+91 77097 75505`), email, office address/hours (`// TODO(decision)` markers), socials, Hero daylight studio image config, agency showreel config, 5-step process, About copy, and Privacy Policy.
- `services.ts` — All **13 Services 2026** definitions (`/services/[slug]`), with `legacySlugs` alias support for backwards-compatible URLs.
- `brands.ts` — Client roster (`brands[]`) distinguishing `status: "active"` (9 ongoing retainers including `Shubhangi Shoppee`) vs `"past"` (11 earlier collaborations), plus `getActiveBrands()`, `getPastBrands()`, `getBrandsByService()`, `getSectorsFromBrands()`, and `getBrandsGroupedBySector()`. **Never add client logo fields here.**
- `cases.ts` — Preserved case study entries (currently hidden from public pages and `sitemap.ts`; `/work/[slug]` redirects to `/clients`).
- `divisions.ts` — Four social channels/Instagram accounts and `aiProductionsDetail` for `/about#channels` and `/channels/ai-productions`.
- `roles.ts` — Eight collaborator categories, 3-step onboarding copy, and availability options (`/join`).

## Replacing Placeholder Showreels & Case Reels

1. Add exported `.mp4` files under `public/videos/` or upload long films to YouTube.
2. In `content/site.ts` (`showreel`), `content/divisions.ts` (`aiProductionsDetail.showreel`), or `content/cases.ts` (`reels[]`):
   - Set `videoSrc: "/videos/your-reel.mp4"` for muted viewport-autoplay loops, **or**
   - Set `youtubeId: "YOUR_VIDEO_ID"` for a lightweight click-to-play YouTube embed.
   - Set `isPlaceholder: false` (and optionally a `posterSrc`) on updated case reels.
3. Run `npx tsc --noEmit` and `npm run build` to verify before deploying.
