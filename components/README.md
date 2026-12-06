# `components/` — Reusable UI & Motion Components

All copy and data are imported from `content/` rather than hardcoded inside components. Cards use rounded-rectangle geometry (`rounded-2xl` / `rounded-xl`) and pill controls (`rounded-full`) on flat dark editorial surfaces.

## Layout, Motion & Chrome
- `MotionProvider.tsx` — Root `<MotionConfig reducedMotion="user">` wrapper respecting system accessibility preferences.
- `Nav.tsx` — Sticky `max-w-7xl` header with official TCU logo, desktop navigation, mobile menu toggle, and bottom `ScrollSpectrumBar`.
- `ScrollSpectrumBar.tsx` — Precision 2px five-colour TCU scroll-progress bar driven by `useScroll()` + `useSpring()`.
- `MobileMenu.tsx` — Full-screen scrollable mobile drawer (`Escape` close, `44px` tap targets, Start-a-project / WhatsApp / Call CTAs).
- `Footer.tsx` — Five-sheet spectrum bar, navigation, channel links, studio contact, and `/privacy` link.
- `WhatsAppFab.tsx` — Floating WhatsApp action wrapped in `TrackedLink` (compact circular button on mobile `<640px`, full pill on `sm+`).
- `FirstVisitLoader.tsx` — First-visit-only splash screen (`AnimatePresence` + staggered 5-colour bar reveal) gated by `sessionStorage` and `prefers-reduced-motion`.
- `HashRedirect.tsx` — Redirects legacy `/#about`, `/#services`, `/#work`, `/#clients`, `/#divisions`, `/#join`, and `/#contact` URLs to their App Router routes.

## Sections, Motion Graphics & Media
- `Hero.tsx` & `HeroMotionDecor.tsx` — Full-viewport centered typography Hero with kinetic 5-colour horizontal spectrum tracks, viewfinder corner marks, staggered headline/CTA entrance, and bottom `Watch Showreel` anchor.
- `ServiceRow.tsx` — Numbered editorial service row with left accent reveal and rounded arrow control linking to `/services/[slug]`.
- `SectorGrid.tsx` — Industry tiles generated dynamically from `content/brands.ts` with staggered scroll entrance and hover lift.
- `NameMarquee.tsx` — Dual CSS marquees displaying client names as text only (paused on hover, wrapped cleanly under `prefers-reduced-motion`).
- `Steps.tsx` — Five-step creative process (`01 Discover` → `05 Evolve`) with sequential expanding colour bars and hover lift.
- `DivisionCard.tsx` — Division card with `compact` mode for Home and full highlights mode for `/divisions`.
- `CaseCard.tsx` — Rounded case study preview card linking to `/work/[slug]`.
- `WorkFilterGrid.tsx` — Interactive sector + service filter grid (horizontally swipeable chips on mobile, wrapped on desktop) reading URL query params via `useSearchParams()`.
- `ReelPlayer.tsx` — Supports viewport-gated muted MP4 loops (`IntersectionObserver`), click-to-load YouTube facade embeds, and labelled poster previews.
- `Reveal.tsx` — Scroll slide wrapper keeping SSR HTML visible when JavaScript is disabled.

## Forms, SEO & Tracking
- `EnquiryForm.tsx` — Project enquiry form (React Hook Form + Zod + `submitEnquiryAction` + `generate_lead` event + WhatsApp handoff; `16px` mobile inputs to prevent iOS focus zoom).
- `JoinForm.tsx` — Collaborator registration form (React Hook Form + Zod + `submitRegistrationAction` + `collaborator_signup` event + WhatsApp handoff).
- `TrackedLink.tsx` — Automatic `whatsapp_click` and `phone_click` dispatcher.
- `CaseViewTracker.tsx` — Fires `view_case` on case study mount.
- `AnalyticsScripts.tsx` — Loads GA4 (`GoogleAnalytics`) and Meta Pixel when configured.
- `JsonLd.tsx` — Outputs `LocalBusiness` structured data.
