# Architecture & Content Decisions Log

This document records source conflicts, missing legacy files, and defaults chosen for open questions during the Next.js rebuild of The Creative Unit (TCU) website.

## 1. Source Conflicts & Resolutions

### Visual System (`PRD` vs `brand-info/02-visual-system.md`)
- **Conflict:** `brand-info/02-visual-system.md` documents a light-mode `Schibsted Grotesk` "Logo-Led Redesign System" (`#FFFFFF` paper, `#000000` ink, `#002157` navy) alongside an older `Anton + Montserrat` collateral palette, whereas `doc/TCU Website Update PRD.md` mandates keeping the **dark editorial look** (`Anton`, `Manrope`, `Instrument Serif`) paired with the five logo-stack colours (`#F06522`, `#FF0000`, `#7DCDCB`, `#EAD51B`, `#C600EE`) and `#002157` navy accents.
- **Resolution:** Followed the PRD conflict rule—implemented the dark editorial palette (`#070709` obsidian ground, `#0E1016` surface, `#002157` navy accents, `Anton` + `Manrope` + `Instrument Serif`) with the exact five stack colours verified from `tcu.png`.

### Missing Legacy `index.html`
- **Observation:** The legacy 960-line `index.html` referenced in the PRD was not present in the workspace (`d:\Projects\TCU`).
- **Resolution:** Reconstructed section parity, route structure, hash-redirect mappings (`/#about` → `/about`, `/#services` → `/services`, etc.), and content architecture from the detailed audit and requirements in `doc/TCU Website Update PRD.md` plus facts in `brand-info/`.

### Unfiltered TCU Scope
- **Resolution:** Combined both PRD and `brand-info/04-divisions-and-roles.md` descriptions so `@unfiltered.tcu` reflects city culture & lifestyle as well as wedding/event content and creator collaborations.

## 2. Open Questions Defaulted (`// TODO(decision)` in `content/`)

1. **Primary Domain (`SITE_URL`):** Defaulted `NEXT_PUBLIC_SITE_URL` in `content/site.ts` and `.env.example` to `https://thecreativeunit.net.in` (chosen for the Netlify rebuild). Pending decision whether `thecreativeunit.in` will redirect to `thecreativeunit.net.in` or vice versa.
2. **Office Street Address, Hours & Google Business Profile Link:** Marked `// TODO(decision)` in `content/site.ts`. Currently displays a Chhatrapati Sambhajinagar (Aurangabad), Maharashtra studio placeholder, `Monday – Saturday, 10:00 AM – 7:00 PM IST`, and a Chhatrapati Sambhajinagar Google Maps embed until exact street/GBP Place ID is supplied.
3. **Service List:** Kept the 8 core services from the PRD (`Digital Marketing`, `Performance Marketing`, `Creative & Graphic Design`, `Video & Content Production`, `AI-Powered Creativity`, `Influencer Marketing`, `Brand Management`, `Event & Wedding Content`). The internal 19-category pricing structure remains strictly off the public site.
4. **First 6 Full Case Pages:** Selected 6 brands spanning distinct sectors with verified details in `brand-info/05-clients-and-cases.md`:
   - `omara-furnishings` (Lifestyle & Retail)
   - `rajdarbar-menswear` (Fashion & Apparel)
   - `sajan-sarita-millennium` (Fashion & Apparel)
   - `jaingiri-travels` (Travel & Experiences)
   - `tanwanis-kids-fun-zone` (Entertainment)
   - `nexora-renewables` (Renewable Energy)
   *(Pending final client sign-off and real exported MP4/reel assets.)*
5. **Showreels & Case Media Placeholders:** Generated bespoke dark-editorial PNG poster assets in `public/images/` and wired `ReelPlayer` slots for both the Agency Showreel (`/`) and the 45-second Marathi historical film on Chhatrapati Sambhajinagar (`/divisions/ai-productions`). Each slot accepts `videoSrc` (muted viewport MP4 loop) or `youtubeId` (lightweight facade embed) without code changes outside `content/`.
6. **Team Section on `/about`:** Omitted individual team profiles per the PRD rule requiring explicit member consent, featuring `Shubham S. Toke, Founder & Head of Operations`.
7. **Styling Choice:** Implemented Tailwind CSS v4 with centralized design tokens in `app/globals.css`.
8. **n8n Webhook Header Name:** Server Actions post JSON payloads with the `x-webhook-secret` header when `N8N_WEBHOOK_SECRET` is configured.
