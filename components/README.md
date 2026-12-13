# `components/` — Reusable UI & Motion Components

All copy and data are imported from `content/` rather than hardcoded inside components. Cards use Brand Kit `14px` corners (`rounded-[14px]`) with crisp `1.5px` borders (`border-navy/15`) and offset shadow layers on light `#FFFFFF` / `#F4F7FB` surfaces paired with `#00112C` navy contrast sections.

## Layout, Motion & Chrome
- `MotionProvider.tsx` — Root `<MotionConfig reducedMotion="user">` wrapper respecting system accessibility preferences.
- `Nav.tsx` — Sticky crisp white glass `max-w-7xl` header with official `tcu-logo-dark.png`, desktop navigation, mobile menu toggle, and bottom `ScrollSpectrumBar`.
- `ScrollSpectrumBar.tsx` — Precision 2px six-colour TCU logo-stack scroll-progress bar driven by `useScroll()` + `useSpring()`.
- `SteppedStripes.tsx` — Animated 6-layer stepped horizontal bars (`orange`, `red`, `teal`, `yellow`, `magenta`, `purple`) derived from the `"unit."` stack motif.
- `MobileMenu.tsx` — Light full-screen scrollable mobile drawer (`Escape` close, `44px` tap targets, Start-a-project / WhatsApp / Call CTAs).
- `Footer.tsx` — `#00112C` navy contrast band with 6-layer spectrum bar, `tcu-logo-light.png`, `#B0FB24` lime highlights, navigation, channel links, studio contact, and `/privacy` link.
- `WhatsAppFab.tsx` — Floating `#00112C` + `#B0FB24` WhatsApp action wrapped in `TrackedLink`.
- `FirstVisitLoader.tsx` — First-visit-only white splash screen (`tcu-logo-dark.png` + animated 6-colour bar reveal) gated by `sessionStorage` and `prefers-reduced-motion`.
- `HashRedirect.tsx` — Redirects legacy `/#about`, `/#services`, `/#work`, `/#clients`, `/#divisions`, `/#join`, and `/#contact` URLs to their App Router routes.

## Sections, Motion Graphics & Media
- `Hero.tsx` & `HeroMotionDecor.tsx` — Asymmetric light-theme split Hero featuring `"The unit behind your brand."`, Higgsfield daylight studio photography framed in `.tcu-offset-blue`, viewfinder corner marks, and bottom `SteppedStripes` fold bar.
- `ServiceRow.tsx` — Numbered service item supporting both 2-column `Services 2026` grid cards (`variant="card"`) and full-width detail rows (`variant="row"`) in `#0466D1` blue + Anton.
- `SectorGrid.tsx` — Industry tiles generated dynamically from `content/brands.ts` with staggered scroll entrance and hover lift.
- `NameMarquee.tsx` — `#00112C` contrast band with dual CSS marquees displaying client names as text only (Anton + Montserrat; wrapped cleanly under `prefers-reduced-motion`).
- `Steps.tsx` — Five-step creative process (`01 Discover` → `05 Evolve`) on light cards with sequential expanding accent bars.
- `DivisionCard.tsx` — Division card with `compact` mode for Home and full highlights mode for `/divisions`.
- `CaseCard.tsx` — Bordered case study preview card linking to `/work/[slug]`.
- `WorkFilterGrid.tsx` — Interactive sector + service filter grid (including legacy service slug alias resolution) with scrollable filter pills on mobile.
- `ReelPlayer.tsx` — Supports viewport-gated muted MP4 loops (`IntersectionObserver`), click-to-load YouTube facade embeds, poster images, and light-paper Brand Kit slot cards (`SteppedStripes`) when `posterSrc` is omitted.
- `Reveal.tsx` — Scroll slide wrapper keeping SSR HTML visible when JavaScript is disabled.

## Forms, SEO & Tracking
- `EnquiryForm.tsx` — Light paper project enquiry form (React Hook Form + Zod + `submitEnquiryAction` + `generate_lead` event + WhatsApp handoff; semantic rose errors; `16px` mobile inputs to prevent iOS focus zoom).
- `JoinForm.tsx` — Light paper collaborator registration form (React Hook Form + Zod + `submitRegistrationAction` + `collaborator_signup` event + WhatsApp handoff).
- `TrackedLink.tsx` — Automatic `whatsapp_click` and `phone_click` dispatcher.
- `CaseViewTracker.tsx` — Fires `view_case` on case study mount.
- `AnalyticsScripts.tsx` — Loads GA4 (`GoogleAnalytics`) and Meta Pixel when configured.
- `JsonLd.tsx` — Outputs `LocalBusiness` structured data.
