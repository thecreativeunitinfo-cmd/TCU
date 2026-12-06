# Architecture & Content Decisions Log

This document records source conflicts, missing legacy files, and defaults chosen for open questions during the Next.js rebuild of The Creative Unit (TCU) website.

## 1. Source Conflicts & Resolutions

### Visual System (`PRD` vs `brand-info/02-visual-system.md`)
- **Conflict:** `brand-info/02-visual-system.md` documents a light-mode `Schibsted Grotesk` "Logo-Led Redesign System" alongside an older `Anton + Montserrat` collateral palette, whereas `doc/TCU Website Update PRD.md` mandates keeping the **dark editorial look** (`Anton`, `Manrope`, `Instrument Serif`) paired with the five logo-stack colours (`#F06522`, `#FF0000`, `#7DCDCB`, `#EAD51B`, `#C600EE`) and `#002157` navy accents.
- **Resolution:** Followed the PRD palette and typography (`Anton`, `Manrope`, `Instrument Serif` on `#070709` / `#0E1016` / `#002157`), refined per iterative design review to use rounded-rectangle cards and pill buttons (`rounded-2xl` / `rounded-xl` / `rounded-full`), flat dark surfaces (zero blur glows or gradients), and a centered typography-led Hero without placeholder montage blocks.

### Missing Legacy `index.html`
- **Observation:** The legacy 960-line `index.html` referenced in the PRD was not present in the workspace (`d:\Projects\TCU`).
- **Resolution:** Reconstructed section parity, route structure, hash-redirect mappings (`/#about` → `/about`, `/#services` → `/services`, etc.), and content architecture from the detailed audit and requirements in `doc/TCU Website Update PRD.md` plus facts in `brand-info/`.

### Unfiltered TCU Scope
- **Resolution:** Combined both PRD and `brand-info/04-divisions-and-roles.md` descriptions so `@unfiltered.tcu` reflects city culture & lifestyle as well as wedding/event content and creator collaborations.

## 2. Open Questions & Decisions

1. **Primary Domain (`SITE_URL` — Resolved):** Set to `https://thecreativeunit.in` (already purchased) in `content/site.ts`, `.env.example`, and `wrangler.jsonc`. `thecreativeunit.net.in` (if used on Netlify during transition) can redirect to `https://thecreativeunit.in`.
2. **Office Street Address & Map (Address Resolved; Hours/GBP Pending):** Updated `content/site.ts` and `JsonLd.tsx` to **The Creative Unit, 8th Floor Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar, Maharashtra 431001**, with Google Maps embed & query pointing to Tridal Apartment, Naralibag. Studio opening hours and exact Google Business Profile short/share URL remain marked `// TODO(decision)` until GBP verification completes.
3. **Hosting Platform (Cloudflare Migration):** Added Cloudflare Workers configuration (`@opennextjs/cloudflare`, `wrangler.jsonc`, `open-next.config.ts`) for migration from Netlify to Cloudflare while keeping `netlify.toml` intact during the transition.
3. **Service List:** Kept the 8 core services from the PRD (`Digital Marketing`, `Performance Marketing`, `Creative & Graphic Design`, `Video & Content Production`, `AI-Powered Creativity`, `Influencer Marketing`, `Brand Management`, `Event & Wedding Content`). The internal 19-category pricing structure remains strictly off the public site.
4. **First 6 Full Case Pages:** Selected 6 brands spanning distinct sectors with verified details in `brand-info/05-clients-and-cases.md`:
   - `omara-furnishings` (Lifestyle & Retail — featured on Home with generated editorial photo)
   - `rajdarbar-menswear` (Fashion & Apparel — featured on Home with generated editorial photo)
   - `sajan-sarita-millennium` (Fashion & Apparel)
   - `jaingiri-travels` (Travel & Experiences)
   - `tanwanis-kids-fun-zone` (Entertainment)
   - `nexora-renewables` (Renewable Energy)
   *(Pending final client sign-off and real exported MP4/reel assets.)*
5. **Showreels & Case Media Assets:** Added generated editorial `.jpg` visuals for the Agency Showreel (`agency-showreel-poster.jpg`), TCU AI Productions (`ai-productions-sambhajinagar.jpg`), About Studio (`studio-chhatrapati-sambhajinagar.jpg`), and all 6 featured case study covers (`omara-furnishings.jpg`, `rajdarbar-menswear.jpg`, `sajan-sarita-millennium.jpg`, `jaingiri-travels.jpg`, `tanwanis-kids-fun-zone.jpg`, `nexora-renewables.jpg`). Per-reel slots (`*-r1..r4.png`) use flat dark-editorial PNG cards until final client MP4 exports or YouTube links are supplied. Each `ReelPlayer` slot accepts `videoSrc` (muted viewport MP4 loop) or `youtubeId` (lightweight facade embed) via `content/`.
6. **Team Section on `/about`:** Omitted individual team profiles per the PRD rule requiring explicit member consent, featuring `Shubham S. Toke, Founder & Head of Operations`.
7. **Styling Choice:** Implemented Tailwind CSS v4 with centralized design tokens in `app/globals.css`.
8. **n8n Webhook Header Name:** Server Actions post JSON payloads with the `x-webhook-secret` header when `N8N_WEBHOOK_SECRET` is configured.
