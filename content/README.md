# `content/` — Typed Agency Data & Copy

Edit files in this folder to update website copy, services, clients, case studies, divisions, or collaborator roles without touching component JSX.

## Files

- `site.ts` — Agency identity, positioning, official tagline (`"The unit behind your brand."`), Brand Kit dark/light logo paths, founder details, phone/WhatsApp (`+91 77097 75505`), email, office address/hours (`// TODO(decision)` markers), socials, Hero daylight studio image config, agency showreel config, 5-step process, About copy, and Privacy Policy.
- `services.ts` — All **13 Services 2026** definitions (`/services/[slug]`), with `legacySlugs` alias support for backwards-compatible URLs.
- `brands.ts` — Full client roster (`brands[]`) and helpers (`getSectorsFromBrands()`, `getBrandsGroupedBySector()`). **Never add client logo fields here.**
- `cases.ts` — Full case studies (`/work/[slug]`) with `reels[]` slots (`posterSrc` optional when rendering native light-paper placeholder slots) and alias-aware `getCasesByService()`.
- `divisions.ts` — Four creative divisions and `aiProductionsDetail` for `/divisions/ai-productions`.
- `roles.ts` — Eight collaborator categories, 3-step onboarding copy, and availability options (`/join`).

## Replacing Placeholder Showreels & Case Reels

1. Add exported `.mp4` files under `public/videos/` or upload long films to YouTube.
2. In `content/site.ts` (`showreel`), `content/divisions.ts` (`aiProductionsDetail.showreel`), or `content/cases.ts` (`reels[]`):
   - Set `videoSrc: "/videos/your-reel.mp4"` for muted viewport-autoplay loops, **or**
   - Set `youtubeId: "YOUR_VIDEO_ID"` for a lightweight click-to-play YouTube embed.
   - Set `isPlaceholder: false` (and optionally a `posterSrc`) on updated case reels.
3. Run `npx tsc --noEmit` and `npm run build` to verify before deploying.
