# Architecture & Content Decisions Log

This document records source conflicts, missing legacy files, and architectural decisions for The Creative Unit (TCU) Next.js website (`https://thecreativeunit.in`).

## 1. Source Conflicts & Resolutions

### Visual System (`December 2026 Light Brand Kit` vs Legacy PRD)
- **Context:** `doc/TCU Website Update PRD.md` originally called for a dark editorial site (`#070709`, `Manrope`, `Instrument Serif`), while `D:\TCU\Brand kit` (`TCU Brand Guidelines.pdf`, `tokens.css`, `tokens.json`, `TCU Services.pdf`) establishes the official December 2026 TCU Brand System.
- **Resolution (Implemented):** Adopted the official **TCU Light Brand Kit** (`TCU Brand Guidelines.pdf`, `tokens.json`, `Brand rules.md`):
  - **Surfaces & Ink:** Crisp light paper grounds (`#FFFFFF` / `#F4F7FB`), `#00112C` navy for display headlines, body text on white, and contrast anchor bands (Name Marquee, Final CTA, Footer), plus `#555555` muted secondary grey text (`#262626` charcoal removed per Brand Kit rules).
  - **Accents & Contrast Discipline:** `#0466D1` blue on light backgrounds (labels, links, accents); `#B0FB24` lime strictly on dark `#00112C` surfaces; `#EE00AE` magenta rules, bullets, and offset shadows; six logo-stack layers (`#F06522`, `#FF0101`, `#7DCDCB`, `#EAD51B`, `#EE00AE`, `#C600EE`) reserved strictly for decorative stripes/offsets (never semantic error states).
  - **Typography & Tagline:** `Anton` (Display) + `Montserrat` (`400`–`800` Sans), aligned exclusively to `"The unit behind your brand."` across Hero, footer, metadata, and OpenGraph cards.
  - **Logos:** Updated `tcu-logo-for-light-bg.png` → `tcu-logo-dark.png` (navy `"unit."` box) on sticky white Navbar and mobile drawer; updated `tcu-logo-for-dark-bg.png` → `tcu-logo-light.png` on `#00112C` Footer. App icons (`favicon.ico`, `icon.png`, `apple-icon.png`) are generated from `tcu-logo-for-dark-bg.png` on `#00112C`.

### Missing Legacy `index.html`
- **Observation:** The legacy 960-line `index.html` referenced in the PRD was not present in the workspace (`d:\Projects\TCU`).
- **Resolution:** Reconstructed section parity, route structure, hash-redirect mappings (`/#about` → `/about`, `/#services` → `/services`, etc.), and content architecture from `doc/TCU Website Update PRD.md`, `brand-info/`, and `D:\TCU\Brand kit`.

### Unfiltered TCU Scope
- **Resolution:** Combined both PRD and `brand-info/04-divisions-and-roles.md` descriptions so `@unfiltered.tcu` reflects city culture & lifestyle as well as wedding photography & event content and creator collaborations.

## 2. Open Questions & Decisions

1. **Primary Domain (`SITE_URL` — Resolved):** Set to `https://thecreativeunit.in` in `content/site.ts`, `.env.example`, and Cloudflare deployment docs.
2. **Office Street Address & Map (Address Resolved; Hours/GBP Pending):** Updated `content/site.ts` and `JsonLd.tsx` to **The Creative Unit, 11, A Wing, Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar, Maharashtra 431001**, with Google Maps embed & query pointing to Tridal Apartment, Naralibag. Studio opening hours and exact Google Business Profile share URL remain marked `// TODO(decision)` until GBP verification completes.
3. **Hosting Platform (Cloudflare Workers Only):** Configured exclusively for Cloudflare Workers (`@opennextjs/cloudflare`, `wrangler.jsonc` with Worker name `tcu`, `open-next.config.ts`). Custom domains (`thecreativeunit.in`, `www.thecreativeunit.in`) are bound via Cloudflare Dashboard.
4. **Services List (`Services 2026`):** Expanded to all **13 official services** from `TCU Services.pdf` (`01 Social Media Management` through `13 Event Management`), while preserving `/services/digital-marketing` resolution via `legacySlugs` so existing links/case references stay unbroken. Internal pricing rate cards remain strictly off the public site.
5. **First 6 Full Case Pages:** Six featured brands spanning distinct sectors with verified details in `brand-info/05-clients-and-cases.md`:
   - `omara-furnishings` (Lifestyle & Retail — featured on Home)
   - `rajdarbar-menswear` (Fashion & Apparel — featured on Home)
   - `tanwanis-kids-fun-zone` (Entertainment — featured on Home)
   - `sajan-sarita-millennium` (Fashion & Apparel)
   - `jaingiri-travels` (Travel & Experiences)
   - `nexora-renewables` (Renewable Energy)
   *(Pending final client sign-off and real exported MP4/reel assets.)*
6. **Showreels & Light Editorial Media Assets:** Removed older unused assets (`unused-assets/`, older landscape `studio-hero.jpg`, and 19 dark placeholder PNG slot cards `*-r1..r4.png`). Generated 10 daylight visuals via Higgsfield (`gpt_image_2_6`) for Portrait Hero (`studio-hero-portrait.jpg` `3:4`), Unfiltered TCU (`unfiltered-tcu.jpg` `4:3`), Agency Showreel (`agency-showreel-poster.jpg`), About Studio (`studio-chhatrapati-sambhajinagar.jpg`), and all 6 case covers (`omara-furnishings.jpg`, `rajdarbar-menswear.jpg`, `sajan-sarita-millennium.jpg`, `jaingiri-travels.jpg`, `tanwanis-kids-fun-zone.jpg`, `nexora-renewables.jpg`), plus kept `ai-productions-sambhajinagar.jpg` for `/divisions/ai-productions`. Pending case reel slots render natively in light-paper Brand Kit styling until MP4 exports or YouTube IDs are added.
7. **Team Section on `/about`:** Omitted individual team profiles per the PRD rule requiring explicit member consent, featuring `Shubham S. Toke, Founder & Head of Operations`.
8. **Styling Choice:** Implemented Tailwind CSS v4 with centralized Brand Kit design tokens in `app/globals.css`.
9. **n8n Webhook Header Name:** Server Actions post JSON payloads with the `x-webhook-secret` header when `N8N_WEBHOOK_SECRET` is configured.
10. **Per-Page SEO, OpenGraph & Structured Data Architecture:** Centralized metadata generation in `lib/seo.ts` (`buildPageMetadata` + Schema.org JSON-LD builders) alongside dynamic `opengraph-image.tsx` handlers for `/services/[slug]` and `/work/[slug]` and per-route `<PageJsonLd />` graphs (`BreadcrumbList`, `Service`, `ItemList`, `CreativeWork`, `VideoObject`, `AboutPage`, `ContactPage`, `CollectionPage`). Legacy `/services/digital-marketing` automatically canonicalizes to `/services/social-media-management`.
