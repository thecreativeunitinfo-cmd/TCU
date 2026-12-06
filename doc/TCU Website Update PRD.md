# TCU Website Update PRD

Dec 6, 2026 · @the creative unit

## Overview

The TCU website moves from one hand-written HTML file to a Next.js and React app. The look stays the same. The site gains real pages, real work samples and enquiries that are saved instead of lost in WhatsApp.

Today the whole site is one 960-line `index.html`. It switches between eight views with `#hash` links, and its data lives in JavaScript arrays inside the page. That is hard to edit and invisible to Google, and every enquiry exists only as a WhatsApp message.

**Goals**

1. Rebuild on Next.js (App Router) and React with TypeScript, keeping the current dark editorial design, copy and brand rules.
2. Give every section its own URL (`/services`, `/work`, `/contact` and so on) with its own title, description and share image, so each page can rank and be shared.
3. Show real proof of work: reels, films and the TCU AI Productions showreel, not just client names and AI imagery.
4. Capture every project enquiry and collaborator registration in a Google Sheet through n8n, and still open WhatsApp for a fast reply.
5. Track enquiries, WhatsApp clicks and registrations with GA4 and the Meta Pixel.

**Non-goals**

- No public prices, packages or rate cards.
- No client logos, invented testimonials, statistics or awards.
- No redesign of the brand. The colours, type and layout carry over.
- No client login, payments or e-commerce.

## Current site audit

The live site is one static HTML file on Netlify. Its CSS and JavaScript are inline and it has eight views behind hash links.

| View | What it shows today | Data source |
| --- | --- | --- |
| Home | Hero with a six-image montage, intro, 8 services, 5 sector tiles, two client-name marquees, 5-step approach, 3 divisions, collaborator band, CTA | `SERVICES`, `BRANDS`, `STEPS`, `DIVS` arrays |
| About | Philosophy, three pillars, founder profile of Shubham S. Toke | Hard-coded HTML |
| Services | Eight service blocks with sub-items | `SERVICES` array |
| Our work | 18 numbered tiles filtered by 8 sectors; each opens a dialog with a generic line and an Instagram link | `BRANDS` array |
| Clients | Index of 18 brands with Instagram handles | `BRANDS` array |
| Creative divisions | @thecreativeunit.in, @inside.tcu, @unfiltered.tcu | `DIVS` array |
| Join the unit | 8 collaborator roles, 3-step process, registration form | `ROLES` array |
| Contact | Phone, WhatsApp, cities, socials, enquiry form | Hard-coded HTML |

**Services listed today:** Digital Marketing, Performance Marketing, Creative & Graphic Design, Video & Content Production, AI-Powered Creativity, Influencer Marketing, Brand Management, Event & Wedding Content.

**Working well, keep:** the dark editorial look (Anton, Manrope and Instrument Serif type, the five logo-stack colours), the client names shown as text only, the WhatsApp-first contact and the reduced-motion support.

## Problems and gaps

The biggest gaps are search visibility, missing proof of work and enquiries that leave no record. All three are fixed by the Next.js rebuild in this PRD.

| # | Problem | Why it matters | Fix in the rebuild |
| --- | --- | --- | --- |
| 1 | All pages are hash views of one URL; titles change only in JavaScript | Google indexes one page, so /services or /contact can never rank | Real routes with server-rendered metadata |
| 2 | With JavaScript off or slow, every view is `display:none` | Blank page for crawlers and slow phones | Pages render as static HTML |
| 3 | No real work is shown: tiles are numbers, dialogs say only "A brand collaboration with The Creative Unit." | Visitors cannot judge quality, which is the main reason to hire an agency | Case pages with real reels, services delivered and links |
| 4 | Enquiry and registration forms only open WhatsApp | Nothing is saved; leads and collaborators get lost in chats | Save to Google Sheet via n8n, then open WhatsApp |
| 5 | No analytics, Meta Pixel or conversion tracking | A performance-marketing agency cannot show its own funnel | GA4 + Meta Pixel with tracked events |
| 6 | TCU AI Productions is missing; divisions show only three Instagram accounts | The newest division and its showreel get no space | A fourth division with its own page |
| 7 | No email or office address anywhere | Weakens trust and local SEO; does not match the Google Business Profile | Show email, address and a map |
| 8 | Sector "Food, Lifestyle & Retail" has no food brand; the "Education, Healthcare, Travel, Energy" tile shows All | Clicking a sector shows brands that do not match its label | Filters driven by the brand list |
| 9 | A 2.2-second loader plays on every load | Slower first view, worse Core Web Vitals | Remove it, or show it on the first visit only |
| 10 | Canonical, OG and schema URLs say thecreativeunit.in | May not match the chosen domain (see Open questions) | One `SITE_URL` setting used everywhere |
| 11 | Brand logo file names sit in the `BRANDS` data | Logos could slip back in despite the no-logo rule | Remove logo fields from brand data |
| 12 | No privacy policy or 404 page | Forms collect names and phone numbers | Add `/privacy` and a styled 404 |

## Brand and content rules

Every page of the rebuild follows these rules. They come from the November 2026 website brief.

- **Positioning line:** Creative | Brand Management | Digital Marketing | Production.
- **Tagline:** "We don't just create content. We create brand experiences."
- **Logo:** the official TCU logo, unaltered.
- **Contact:** +91 77097 75505 is the only phone and WhatsApp number. Do not use +91 98505 11502.
- **Email:** thecreativeunit.info@gmail.com.
- **Cities served:** Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik.
- **Clients:** names as text only, no client logos anywhere.
- **No** prices, packages, rate cards, invented testimonials, statistics or awards.
- **Founder title:** Shubham S. Toke, Founder & Head of Operations.
- **AI imagery** stays labelled "AI visual by TCU".
- **Socials:** Instagram @thecreativeunit.in, @inside.tcu and @unfiltered.tcu; Facebook page; YouTube @Thecreativeunit.In01.

## Requirements

The first release needs every P0 item. P1 items follow within the next release, and P2 items are backlog.

| ID | Area | Requirement | Priority |
| --- | --- | --- | --- |
| R01 | Platform | Rebuild in Next.js (App Router), React and TypeScript; one route per section | P0 Must |
| R02 | Design | Port the current design tokens, type and layout into reusable React components; visual parity with today's site | P0 Must |
| R03 | Services | Each service gets its own page at `/services/[slug]` with sub-services, related work and an enquiry button preset to that service | P0 Must |
| R04 | Work | Case pages at `/work/[slug]`: brand, sector, services delivered, 3 to 6 real reels or posts, link to live Instagram. No made-up results | P0 Must |
| R05 | Work | Launch with at least 6 full case pages; the remaining brands keep a short profile | P0 Must |
| R06 | Showreel | Agency showreel on the home page, plus the TCU AI Productions showreel (45-second Marathi film on Chhatrapati Sambhajinagar) | P1 Should |
| R07 | Divisions | Add TCU AI Productions as a fourth division with its own page | P0 Must |
| R08 | Contact | Show the email, office address, Google Map, Google Business Profile link and office hours | P0 Must |
| R09 | Leads | Enquiry form saves to a Google Sheet through an n8n webhook, then opens WhatsApp with the message prefilled | P0 Must |
| R10 | Collaborators | Registration form saves to a separate Sheet tab with role, city, portfolio link and availability | P0 Must |
| R11 | Forms | Validation with React Hook Form and Zod; spam protection with a honeypot field and a rate limit | P0 Must |
| R12 | Tracking | GA4 and Meta Pixel with events for form submit, WhatsApp click, phone click and registration | P0 Must |
| R13 | SEO | Per-page title, description, canonical and share image; `sitemap.xml`, `robots.txt`; LocalBusiness schema | P0 Must |
| R14 | Legal | `/privacy` page covering what the forms collect and why; a styled 404 page | P0 Must |
| R15 | Accessibility | WCAG 2.1 AA: keyboard use, focus states, contrast, alt text, reduced motion | P0 Must |
| R16 | Sectors | Sector tiles and filters built from the brand list, so every label matches its brands | P1 Should |
| R17 | Motion | Scroll reveals, marquees and page transitions with the Motion library; loader on first visit only | P1 Should |
| R18 | Local SEO | Copy and metadata use both "Chhatrapati Sambhajinagar" and "Aurangabad", plus Pune, Mumbai and Nashik | P1 Should |
| R19 | Clients | Update the client list to the current roster; text names only | P1 Should |
| R20 | Reviews | Show real Google Business Profile reviews, quoted as written and linked | P2 Later |
| R21 | Chatbot | Website chat widget answered by the n8n chatbot and its Google Sheets knowledge base | P2 Later |
| R22 | Content | Move content from code files to a headless CMS so the team can edit without a developer | P2 Later |
| R23 | Language | Marathi version of key pages | P2 Later |
| R24 | Insights | Blog or insights section for case write-ups and local marketing tips | P2 Later |

## Page-by-page changes

The eight hash views become eleven route groups. Old `#hash` links redirect to the new pages so shared links keep working.

| Route | Page | Changes from today |
| --- | --- | --- |
| `/` | Home | Showreel section after the intro; services link to their own pages; "Selected work" shows 3 case cards with real thumbnails; four divisions; email and address in the CTA |
| `/about` | About | Keep philosophy, pillars and founder. Add the office photo and city. Optional team section, only with each member's consent |
| `/services` | Services | Index of all services, each linking to its page |
| `/services/[slug]` | One service | Summary, sub-services, how TCU delivers it, related case pages, enquiry button that presets the service |
| `/work` | Our work | Grid of case cards with a real cover image, sector and services; filters by sector and by service |
| `/work/[slug]` | Case page | Brand, sector, services delivered, embedded reels or posts, "See the live work" link, "Start a similar project" button |
| `/clients` | Clients | Current roster as text names with Instagram links, grouped by sector |
| `/divisions` | Divisions | Four divisions: The Creative Unit, Inside TCU, Unfiltered TCU, TCU AI Productions |
| `/divisions/ai-productions` | TCU AI Productions | Showreel, what the division makes (AI films, AI ad concepts, AI visuals) and an enquiry button |
| `/join` | Join the unit | Same roles and steps; the form also saves to the Collaborators sheet and shows a confirmation screen |
| `/contact` | Contact | Add email, office address, embedded map, Google Business Profile link and hours; the form saves the lead, then opens WhatsApp |
| `/privacy` | Privacy policy | New: what the forms collect, how it is used and how to ask for deletion |
| 404 | Not found | New: on-brand page with links to Home, Work and Contact |

**Redirects:** `/#about` to `/about`, `/#services` to `/services` and the same for every old view. Hash links cannot be redirected on the server, so a small script on the home page handles them.

## Technical requirements

The site is built in Next.js with the App Router, React and TypeScript, and deployed on Netlify. Every marketing page is pre-rendered to static HTML at build time. The two forms use a Server Action.

### Stack

| Layer | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js, current stable release, App Router | Real routes, static generation, built-in metadata and image tools |
| UI | React 19 with TypeScript | Reusable typed components |
| Styling | Tailwind CSS v4, with the current colours, fonts and spacing as theme tokens | Same look, less custom CSS to maintain |
| Fonts | `next/font/google` for Anton, Manrope and Instrument Serif | Self-hosted fonts, no layout shift |
| Images | `next/image` with WebP or AVIF and set sizes | Fast loading on phones |
| Animation | Motion for React (the `motion` package) for reveals and page transitions; CSS for marquees | Smooth effects that respect reduced motion |
| Forms | React Hook Form + Zod, sent by a Server Action | One validation rule set for browser and server |
| Lead storage | n8n webhook writing to a Google Sheet (Leads tab, Collaborators tab) | Uses TCU's existing n8n setup |
| Analytics | GA4 through `@next/third-parties`, Meta Pixel | Conversion tracking for TCU's own funnel |
| Hosting | Netlify, with deploy previews for every pull request | Already TCU's host |
| Code | GitHub repository, ESLint and Prettier | Reviewed, repeatable releases |

### Project structure

```
app/
  layout.tsx            nav, footer, WhatsApp button, fonts, analytics
  page.tsx              home
  about/page.tsx
  services/page.tsx
  services/[slug]/page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  clients/page.tsx
  divisions/page.tsx
  divisions/ai-productions/page.tsx
  join/page.tsx
  contact/page.tsx
  privacy/page.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
  actions/submit-enquiry.ts
  actions/submit-registration.ts
components/            Nav, MobileMenu, Hero, ServiceRow, SectorGrid,
                       NameMarquee, Steps, DivisionCard, CaseCard,
                       ReelPlayer, EnquiryForm, JoinForm, Footer, WhatsAppFab
content/               services.ts, brands.ts, cases.ts, divisions.ts,
                       roles.ts, site.ts (phone, email, address, socials)
public/                logo, AI visuals, reel posters and videos
```

All copy and lists live in `content/`, typed with TypeScript, not inside components. A later move to a CMS (R22) then changes only this folder.

### Form flow

1. The visitor fills the enquiry or registration form; Zod checks it in the browser.
2. The Server Action checks it again, rejects honeypot hits and applies a rate limit per IP.
3. The action posts the data to the n8n webhook with a shared secret; n8n adds a row to the Leads or Collaborators tab.
4. The page shows a thank-you screen with a "Continue on WhatsApp" button that opens the prefilled message to +91 77097 75505.
5. If the webhook fails, the WhatsApp step still works and the error is logged, so no lead is lost.

### SEO

- `generateMetadata` on every page: title, description, canonical and Open Graph tags.
- Share images made with `opengraph-image` files per section.
- `sitemap.ts` lists every static and case page; `robots.ts` allows all and points to the sitemap.
- JSON-LD `LocalBusiness` with name, logo, phone, email, address, areas served and social profiles.
- One `NEXT_PUBLIC_SITE_URL` value feeds canonicals, sitemap and schema.

### Tracking events

| Event | Fires when |
| --- | --- |
| `generate_lead` | Enquiry form saved |
| `collaborator_signup` | Registration form saved |
| `whatsapp_click` | Any WhatsApp link or button pressed |
| `phone_click` | Any `tel:` link pressed |
| `view_case` | A case page opened |

The Meta Pixel sends `Lead` on enquiry and `CompleteRegistration` on collaborator signup.

### Performance and quality

- Core Web Vitals pass on mobile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- Lighthouse 90 or more for Performance, Accessibility, Best Practices and SEO on Home, Work and Contact.
- Reels load as short muted MP4 loops with a poster image and play only when on screen; long films use a lightweight YouTube embed.

### Environment settings

`NEXT_PUBLIC_SITE_URL`, `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. Secrets are set in Netlify, never committed to the code.

## Release phases

The work ships in four phases. Each phase ends on a Netlify deploy preview that Shubham approves before it goes live. Dates are set once the open questions below are answered.

1. **Foundation:** Next.js project, design tokens, fonts, layout, nav, footer and the content files moved out of the old arrays.
   - Done when every current view exists as its own route and matches today's design on mobile and desktop.
2. **Lead capture and launch (all P0):** both forms wired to n8n and Google Sheets, analytics, SEO metadata, sitemap, schema, contact details, privacy and 404 pages, hash redirects, TCU AI Productions division.
   - Done when a test enquiry and a test registration each land in the Sheet and open WhatsApp, and GA4 shows the events.
   - Done when Lighthouse scores 90 or more on Home, Work and Contact.
   - Then switch the domain to the new build.
3. **Proof of work (P1):** showreels, 6 or more full case pages, service pages linked to cases, sector filters fixed, updated client list, motion polish.
   - Done when every service page links to at least one case page and every sector filter shows only matching brands.
4. **Growth (P2):** Google reviews, website chatbot, CMS, Marathi pages, insights section.
   - Each item ships on its own once approved.

## Success metrics

The old site has no tracking, so the first 30 days after launch set the baseline. Targets are filled in after that month.

| Metric | Source | Baseline | Target |
| --- | --- | --- | --- |
| Project enquiries saved per month | Leads sheet | First 30 days | To set |
| WhatsApp clicks per month | GA4 `whatsapp_click` | First 30 days | To set |
| Enquiry rate (enquiries ÷ visitors) | GA4 | First 30 days | To set |
| Collaborator registrations per month | Collaborators sheet | First 30 days | To set |
| Pages indexed by Google | Search Console | 0 separate pages today | Every route and case page |
| Search clicks for local agency terms | Search Console | First 30 days | To set |
| Core Web Vitals on mobile | Search Console, PageSpeed Insights | Not measured | All pages "Good" |

## Open questions

These decisions are needed before Phase 2 can go live.

- [ ] **Domain:** the code points to thecreativeunit.in, but thecreativeunit.net.in was chosen for the Netlify rebuild. Which one is the main address, and should the other redirect to it?
- [ ] **Office address and hours:** what exact address and hours should the contact page and map show? They should match the Google Business Profile.
- [ ] **Service list:** keep the current eight services, or match the 19 categories in the pricing catalogue? Should Photography, Event Management or Website Development get their own pages?
- [ ] **Unfiltered TCU:** the site describes it as city culture and lifestyle. Should it also mention wedding and event content and influencer management?
- [ ] **Case pages:** which 6 brands get full case pages first, and has each client agreed to its work being shown?
- [ ] **Client list:** which brands from the current roster are missing from the 18 on the site? For example, Balle Balle Tandoori and Biryani.
- [ ] **Showreel:** is there an agency showreel ready, or does one need to be cut from existing reels?
- [ ] **Team section:** show the core team on the About page? Only with each person's consent.
- [ ] **Styling:** Tailwind CSS (recommended) or CSS Modules kept close to the current stylesheet?
- [ ] **Builder and owner:** who builds the site (TCU team or a developer from the collaborator network), and who updates content after launch?



# ROLE
You are a senior full-stack engineer and designer building the new website for **The Creative Unit (TCU)**, a creative, brand management, digital marketing and production agency based in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Work autonomously, in phases, and verify each phase before moving on.

# SOURCES OF TRUTH (read ALL before writing any code)
1. `PRD.md`: the TCU Website Update PRD. This is the primary spec.
2. `index.html`: the current 960-line site. Port its design tokens, copy, layout and behaviour into React components. Visual parity is required.
3. Brand pack: `01-brand-identity.md`, `02-visual-system.md`, `03-services-and-retainer.md`, `04-divisions-and-roles.md`, `05-clients-and-cases.md`, `06-operations-and-projects.md`, `brand-data.json`. Use these for facts (divisions, services, clients, team, contact details).

**Conflict rule:** If the PRD and the brand pack disagree on visual styling, the PRD wins. Keep the current dark editorial look: Anton, Manrope and Instrument Serif, with the five logo-stack colours extracted from `index.html`. Do NOT adopt the "Logo-Led Redesign" fonts (Schibsted Grotesk) or the legacy collateral system. If brand facts conflict (phone, email, titles), the PRD "Brand and content rules" section wins. If a conflict affects anything important, list it in `DECISIONS.md` rather than guessing silently.

# STACK (non-negotiable)
- Next.js (current stable, App Router), React 19, TypeScript (strict)
- Tailwind CSS v4 with design tokens from the current site as theme variables
- `next/font/google` for Anton, Manrope, Instrument Serif
- `next/image` for all images (WebP/AVIF, explicit sizes)
- `motion` (Motion for React) for scroll reveals and page transitions; CSS for marquees; respect `prefers-reduced-motion`
- React Hook Form + Zod for forms, submitted through Server Actions
- GA4 via `@next/third-parties`, plus Meta Pixel
- Deploy target: Netlify (add `netlify.toml` and the Next.js runtime config)
- ESLint + Prettier

# ARCHITECTURE
Use exactly the structure in the PRD ("Project structure"):
- `app/` routes: `/`, `/about`, `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/clients`, `/divisions`, `/divisions/ai-productions`, `/join`, `/contact`, `/privacy`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, `actions/submit-enquiry.ts`, `actions/submit-registration.ts`
- `components/`: Nav, MobileMenu, Hero, ServiceRow, SectorGrid, NameMarquee, Steps, DivisionCard, CaseCard, ReelPlayer, EnquiryForm, JoinForm, Footer, WhatsAppFab
- `content/`: `services.ts`, `brands.ts`, `cases.ts`, `divisions.ts`, `roles.ts`, `site.ts` (phone, email, address, socials, SITE_URL)

**All copy and lists live in `content/`, typed, never inline in components.** Use `generateStaticParams` so every marketing page is pre-rendered static HTML. Pages must be fully readable with JavaScript disabled.

# HARD BRAND RULES (violating any of these is a failure)
- Positioning line: "Creative | Brand Management | Digital Marketing | Production"
- Tagline: "We don't just create content. We create brand experiences."
- Only phone and WhatsApp number: **+91 77097 75505**. Never use +91 98505 11502.
- Email: thecreativeunit.info@gmail.com
- Cities served: Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik
- Clients shown as TEXT NAMES ONLY. No client logos anywhere. Remove all logo fields from brand data.
- NO prices, packages, rate cards, invented testimonials, statistics, awards or fabricated results. Do not use the internal 19-category pricing structure publicly.
- Founder: "Shubham S. Toke, Founder & Head of Operations"
- AI imagery always labelled "AI visual by TCU"
- Socials: Instagram @thecreativeunit.in, @inside.tcu, @unfiltered.tcu; Facebook page; YouTube @Thecreativeunit.In01
- Use the official TCU logo unaltered (look for it in the repo or `index.html` assets; if missing, use a clearly marked placeholder and log it)

# FEATURES TO BUILD

**Services:** 8 services from the current site (Digital Marketing, Performance Marketing, Creative & Graphic Design, Video & Content Production, AI-Powered Creativity, Influencer Marketing, Brand Management, Event & Wedding Content). Each gets `/services/[slug]` with summary, sub-services, how TCU delivers it, related cases, and an enquiry button that presets the service.

**Work:** `/work` grid with real cover images, filters by sector AND service. Filters are generated from the brand data so labels always match their brands. `/work/[slug]` case pages: brand, sector, services delivered, 3 to 6 reels/posts, "See the live work" link, "Start a similar project" button. Build the case template and 6 full cases using data from `05-clients-and-cases.md`. Use clearly marked placeholder media where real reels aren't provided, and never invent results.

**Divisions:** 4 divisions (The Creative Unit, Inside TCU, Unfiltered TCU, TCU AI Productions). `/divisions/ai-productions` has a showreel slot (45-second Marathi film on Chhatrapati Sambhajinagar), what the division makes, and an enquiry button.

**Clients:** text names grouped by sector with Instagram links. Include "Balle Balle Tandoori and Biryani" and the full roster from `05-clients-and-cases.md`.

**Forms** (Enquiry + Join/Registration):
1. Zod validation in the browser and again in the Server Action
2. Honeypot field plus per-IP rate limit
3. POST to `N8N_WEBHOOK_URL` with `N8N_WEBHOOK_SECRET` header; payload includes `type` ("lead" or "collaborator"), the fields, timestamp, source page
4. On success show a thank-you screen with a "Continue on WhatsApp" button opening a prefilled `wa.me/917709775505` message
5. If the webhook fails, log the error and STILL show the WhatsApp step, so no lead is lost
- Enquiry fields: name, phone, email (optional), service, city, message
- Registration fields: name, phone, role, city, portfolio link, availability (roles from `roles.ts`)

**Contact page:** phone, WhatsApp, email, office address, embedded Google Map, Google Business Profile link, office hours. Take these from `site.ts` with TODO placeholders if unknown.

**Tracking events:** `generate_lead`, `collaborator_signup`, `whatsapp_click`, `phone_click`, `view_case`. Meta Pixel: `Lead` on enquiry, `CompleteRegistration` on signup. Create a single `track()` helper and a `<TrackedLink>` wrapper so every WhatsApp and `tel:` link is covered automatically.

**SEO:** `generateMetadata` on every page (title, description, canonical, OG). `opengraph-image` per section. `sitemap.ts` and `robots.ts`. JSON-LD `LocalBusiness` (name, logo, phone, email, address, areaServed, sameAs). Use "Chhatrapati Sambhajinagar" AND "Aurangabad" naturally in copy and metadata, plus Pune, Mumbai, Nashik. Everything uses `NEXT_PUBLIC_SITE_URL`.

**Redirects:** old `#about`, `#services`, `#work`, `#clients`, `#divisions`, `#join`, `#contact` hash links redirect to the new routes via a small client script on the home page.

**Other:** `/privacy` page (what the forms collect, why, how to request deletion), a styled on-brand 404, a floating WhatsApp button, loader on first visit only (sessionStorage flag), and a showreel section on the home page after the intro (slot ready, with placeholder if no video).

# QUALITY BAR
- WCAG 2.1 AA: keyboard navigation, visible focus, contrast, alt text, reduced motion
- Mobile-first; verify at 375px, 768px, 1280px
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1
- Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO) on Home, Work, Contact
- Reels: short muted MP4 loops with poster, play only when in viewport; long films via lightweight YouTube embed (facade pattern)
- No `any`, no inline copy in components, no committed secrets

# ENVIRONMENT
Create `.env.example` with: `NEXT_PUBLIC_SITE_URL`, `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. Default `NEXT_PUBLIC_SITE_URL` to `https://thecreativeunit.net.in` in one place only, and note the domain question in `DECISIONS.md`.

# OPEN QUESTIONS: DO NOT BLOCK ON THESE
Pick the sensible default, centralise it in `content/site.ts` or `content/*.ts`, mark it with `// TODO(decision)`, and record it in `DECISIONS.md`:
domain, office address and hours, service list (keep the current 8), which 6 brands get full cases, showreel availability, team section (omit), styling (Tailwind).

# WORKFLOW
Work in the PRD's phases. After each phase, run `npm run build`, `npm run lint` and `tsc --noEmit`, fix errors, and summarise what's done.
1. **Foundation:** project setup, tokens, fonts, layout, nav, footer, `content/` files migrated from `index.html` arrays, every current view as its own route at visual parity.
2. **Lead capture and launch:** forms plus Server Actions, n8n webhook, tracking, SEO, sitemap, schema, contact details, privacy, 404, hash redirects, AI Productions page.
3. **Proof of work:** showreel, 6 case pages, service pages linked to cases, sector filters, client list, motion polish.
4. Stop after phase 3. Phase 4 (reviews, chatbot, CMS, Marathi, blog) is out of scope.

Test the form flow end to end with a mocked webhook. Before finishing, produce a `README.md` (setup, env vars, how to edit `content/`, how to deploy to Netlify) and `DECISIONS.md` (assumptions, placeholders, conflicts found between sources).

Start by reading all source files, then post a short plan (routes, components, content schema) before writing code.