# Architecture & Content Decisions Log

This document records source conflicts, missing legacy files, and architectural decisions for The Creative Unit (TCU) Next.js website (`https://thecreativeunit.in`).

## 1. Source Conflicts & Resolutions

### Visual System (`December 2026 Light Brand Kit` vs Legacy PRD)
- **Context:** `doc/TCU Website Update PRD.md` originally called for a dark editorial site (`#070709`, `Manrope`, `Instrument Serif`), while `D:\TCU\Brand kit` (`TCU Brand Guidelines.pdf`, `tokens.css`, `tokens.json`, `TCU Services.pdf`) establishes the official December 2026 TCU Brand System.
- **Resolution (Implemented):** Adopted the official **TCU Light Brand Kit** (`TCU Brand Guidelines.pdf`, `tokens.json`, `Brand rules.md`):
  - **Surfaces & Ink:** Crisp light paper grounds (`#FFFFFF` / `#F4F7FB`), `#00112C` navy for display headlines, body text on white, and contrast anchor bands (Name Marquee, Final CTA, Footer), plus `#555555` muted secondary grey text (`#262626` charcoal removed per Brand Kit rules).
  - **Accents & Contrast Discipline:** `#0466D1` blue on light backgrounds (labels, links, accents); `#B0FB24` lime strictly on dark `#00112C` surfaces; `#EE00AE` magenta rules, bullets, and offset shadows; six logo-stack layers (`#F06522`, `#FF0101`, `#7DCDCB`, `#EAD51B`, `#EE00AE`, `#C600EE`) reserved strictly for decorative stripes/offsets (never semantic error states).
  - **Typography & Tagline:** `Anton` (Display) + `Montserrat` (`400`–`800` Sans), aligned exclusively to `"The unit behind your brand."` across Hero, footer, metadata, and OpenGraph cards.
  - **Logos:** Updated `tcu-logo-for-light-bg.png` → `tcu-logo-dark.png` (navy `"unit."` box) on sticky white Navbar and mobile drawer; updated `tcu-logo-for-dark-bg.png` → `tcu-logo-light.png` on `#00112C` Footer. App icons (`app/icon.png` at `512×512`, `app/apple-icon.png` at `180×180`, and `app/favicon.ico`) are generated directly from the official stacked `"U."` mark (`public/assets/logo/tcu-icon.png`).

### Missing Legacy `index.html`
- **Observation:** The legacy 960-line `index.html` referenced in the PRD was not present in the workspace (`d:\Projects\TCU`).
- **Resolution:** Reconstructed section parity, route structure, hash-redirect mappings (`/#about` → `/about`, `/#services` → `/services`, etc.), and content architecture from `doc/TCU Website Update PRD.md`, `brand-info/`, and `D:\TCU\Brand kit`.

### Channels & Social Accounts Scope (`Unfiltered TCU` & `/about` Channels Showcase)
- **Resolution:** Moved the Channels & Instagram Accounts showcase (`@thecreativeunit.in`, `@inside.tcu`, `@unfiltered.tcu`, and YouTube `TCU AI Productions`) into `/about` (`#channels` section) and removed Channels/Divisions from the top navbar (`/channels` and `/divisions` redirect cleanly to `/about` without hash auto-scroll; `/channels/ai-productions` stays live as the AI showreel subpage). Combined both PRD and `brand-info/` descriptions for `@unfiltered.tcu` (city culture, lifestyle, wedding/event content, and creator collaborations).

## 2. Open Questions & Decisions

1. **Primary Domain (`SITE_URL` — Resolved):** Set to `https://thecreativeunit.in` in `content/site.ts`, `.env.example`, and Cloudflare deployment docs.
2. **Office Street Address & Map (Address Resolved; Hours/GBP Pending):** Updated `content/site.ts` and `JsonLd.tsx` to **The Creative Unit, 11, A Wing, Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar, Maharashtra 431001**, with Google Maps embed & query pointing to Tridal Apartment, Naralibag. Studio opening hours and exact Google Business Profile share URL remain marked `// TODO(decision)` until GBP verification completes.
3. **Hosting Platform (Cloudflare Workers Only):** Configured exclusively for Cloudflare Workers (`@opennextjs/cloudflare`, `wrangler.jsonc` with Worker name `tcu`, `open-next.config.ts`). Custom domains (`thecreativeunit.in`, `www.thecreativeunit.in`) are bound via Cloudflare Dashboard.
4. **Services List (`Services 2026`):** Expanded to all **13 official services** from `TCU Services.pdf` (`01 Social Media Management` through `13 Event Management`), while preserving `/services/digital-marketing` resolution via `legacySlugs` so existing inbound links stay unbroken. Internal pricing rate cards remain strictly off the public site.
5. **Combined `Clients` Portfolio Route, Active vs Earlier Brands & Excluded Hidden Case Studies:** Combined `/work` and `/clients` into one structured `/clients` directory (`{ label: "Clients", href: "/clients" }` in the navbar; `/work` and `/work/[slug]` redirect cleanly to `/clients` with `noindex`). `content/brands.ts` marks the 9 active brand retainers (`Nexora Homes`, `Nexora Renewables`, `Woodzone`, `Brain Booster`, `Nisha Group`, `Jaingiri Travels`, `Tanwani's Kids Fun Zone`, `Shubhangi Shoppee`, `OMARA Furnishings`) with `status: "active"` and earlier collaborations with `status: "past"`. Detailed case study files (`cases.ts`, `CaseCard.tsx`, `CaseViewTracker.tsx`, `public/images/cases/`) are archived locally in gitignored `hidden-content/` and not committed to GitHub.
6. **Showreels & Light Editorial Media Assets:** Visuals via Higgsfield (`gpt_image_2_6`) live in `public/images/` for Portrait Hero (`studio-hero-portrait.jpg` `3:4`), Unfiltered TCU (`unfiltered-tcu.jpg` `4:3`), Agency Showreel (`agency-showreel-poster.jpg`), About Studio (`studio-chhatrapati-sambhajinagar.jpg`), Founder Portrait (`founder-shubham-toke.jpg` `3:4`), Crew Collaboration (`crew-collaboration.jpg`), and `ai-productions-sambhajinagar.jpg` for `/channels/ai-productions`.
7. **Team Section on `/about`:** Omitted individual team profiles per the PRD rule requiring explicit member consent, featuring `Shubham S. Toke, Founder & Head of Operations`.
8. **Styling Choice:** Implemented Tailwind CSS v4 with centralized Brand Kit design tokens in `app/globals.css`.
9. **n8n Webhook Header Name:** Server Actions post JSON payloads with the `x-webhook-secret` header when `N8N_WEBHOOK_SECRET` is configured.
10. **Per-Page SEO, OpenGraph & Structured Data Architecture:** Centralized metadata generation in `lib/seo.ts` (`buildPageMetadata` + Schema.org JSON-LD builders) alongside dynamic `opengraph-image.tsx` handlers for `/services/[slug]` and per-route `<PageJsonLd />` graphs (`BreadcrumbList`, `Service`, `ItemList`, `VideoObject`, `AboutPage`, `ContactPage`, `CollectionPage`). Legacy `/services/digital-marketing` automatically canonicalizes (`noindex`) to `/services/social-media-management`.
