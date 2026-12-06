# `components/` — Reusable UI Components

All copy and data are imported from `content/` rather than hardcoded inside components.

## Layout & Chrome
- `Nav.tsx` — Sticky header with official TCU logo, desktop navigation, and mobile menu toggle.
- `MobileMenu.tsx` — Full-screen accessible mobile drawer (`Escape` close, `44px` tap targets, WhatsApp/Call CTAs).
- `Footer.tsx` — Five-sheet spectrum bar, navigation, channel links, studio contact, and `/privacy` link.
- `WhatsAppFab.tsx` — Floating WhatsApp button wrapped in `TrackedLink`.
- `FirstVisitLoader.tsx` — First-visit-only splash screen gated by `sessionStorage` and `prefers-reduced-motion`.
- `HashRedirect.tsx` — Redirects legacy `/#about`, `/#services`, `/#work`, `/#clients`, `/#divisions`, `/#join`, and `/#contact` URLs to their App Router routes.

## Sections & Media
- `Hero.tsx` — Positioning pill, Anton + Instrument Serif headline, CTAs, and 6-tile montage labelled `AI visual by TCU`.
- `ServiceRow.tsx` — Numbered editorial service row linking to `/services/[slug]`.
- `SectorGrid.tsx` — Industry tiles generated dynamically from `content/brands.ts`.
- `NameMarquee.tsx` — Dual CSS marquees displaying client names as text only (paused on hover, disabled under `prefers-reduced-motion`).
- `Steps.tsx` — Five-step creative process (`01 Discover` → `05 Evolve`) mapped to the 5 TCU stack colours.
- `DivisionCard.tsx` — Division card with `compact` mode for Home and full highlights mode for `/divisions`.
- `CaseCard.tsx` — Case study preview card linking to `/work/[slug]`.
- `WorkFilterGrid.tsx` — Interactive sector + service filter grid reading URL query params via `useSearchParams()`.
- `ReelPlayer.tsx` — Supports viewport-gated muted MP4 loops (`IntersectionObserver`), click-to-load YouTube facade embeds, and labelled placeholder poster previews.
- `Reveal.tsx` — Scroll reveal wrapper using `motion/react` with reduced-motion fallback.

## Forms, SEO & Tracking
- `EnquiryForm.tsx` — Project enquiry form (React Hook Form + Zod + `submitEnquiryAction` + `generate_lead` event + WhatsApp handoff).
- `JoinForm.tsx` — Collaborator registration form (React Hook Form + Zod + `submitRegistrationAction` + `collaborator_signup` event + WhatsApp handoff).
- `TrackedLink.tsx` — Automatic `whatsapp_click` and `phone_click` dispatcher.
- `CaseViewTracker.tsx` — Fires `view_case` on case study mount.
- `AnalyticsScripts.tsx` — Loads GA4 (`GoogleAnalytics`) and Meta Pixel when configured.
- `JsonLd.tsx` — Outputs `LocalBusiness` structured data.
