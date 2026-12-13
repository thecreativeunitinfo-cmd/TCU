# `components/` — Reusable UI & Motion Components

All copy and data are imported from `content/` rather than hardcoded inside components. Cards use Brand Kit `14px` corners (`rounded-[14px]`) with crisp `1.5px` borders (`border-navy/15`) and offset shadow layers on light `#FFFFFF` / `#F4F7FB` surfaces paired with `#00112C` navy contrast sections.

## Layout, Motion & Chrome
- `MotionProvider.tsx` — Root `<MotionConfig reducedMotion="user">` wrapper respecting system accessibility preferences.
- `Nav.tsx` — Sticky crisp white glass `max-w-7xl` header with official `tcu-logo-dark.png`, spring `layoutId` active underline, mobile menu toggle, and bottom `ScrollSpectrumBar`.
- `ScrollSpectrumBar.tsx` — Permanent 3px six-colour TCU logo-stack bar under the sticky Navbar overlaid with a spring `useScroll()` progress sweep.
- `SteppedStripes.tsx` — Animated 6-layer stepped horizontal bars (`orange`, `red`, `teal`, `yellow`, `magenta`, `purple`) derived from the `"unit."` stack motif.
- `MobileMenu.tsx` — Animated (`AnimatePresence`) light full-screen scrollable mobile drawer with staggered link entrance (`Escape` close, `44px` tap targets, Start-a-project / WhatsApp / Call CTAs).
- `Footer.tsx` — `#00112C` navy contrast band with 6-layer spectrum bar, `tcu-logo-light.png`, `#B0FB24` lime highlights, navigation, channel links, studio contact, and `/privacy` link.
- `WhatsAppFab.tsx` — Floating `#00112C` + `#B0FB24` WhatsApp action wrapped in `TrackedLink`.
- `FirstVisitLoader.tsx` — First-visit-only white splash screen (`tcu-logo-dark.png` + animated 6-colour bar reveal) gated by `sessionStorage` and `prefers-reduced-motion`.
- `HashRedirect.tsx` — Redirects legacy `/#about`, `/#services`, `/#work`, `/#clients`, `/#divisions`, `/#join`, and `/#contact` URLs to their App Router routes.

## Sections, Motion Graphics & Media
- `Hero.tsx` & `HeroMotionDecor.tsx` — Asymmetric light-theme split Hero featuring solid navy `"The unit behind your brand."`, clip-mask headline entrance, scroll-parallax portrait studio photography (`3:4`) framed in `.tcu-offset-magenta`, inline showreel link, and bottom city roster.
- `ServiceRow.tsx` — Staggered animated numbered service item supporting 4-column desktop `Services 2026` grid cards (Montserrat ExtraBold `19px` titles + blue `01`–`13` Anton numbers), compact mobile numbered strips, and full-width detail rows (`variant="row"`).
- `SectorGrid.tsx` — Supports both compact inline industry pill clusters (`variant="pills"` on Home) and sector filter cards (`variant="grid"`) generated dynamically from `content/brands.ts`.
- `NameMarquee.tsx` — `#00112C` contrast band with dual CSS marquees displaying client names as Anton uppercase text only (wrapped cleanly under `prefers-reduced-motion`).
- `Steps.tsx` — Five-step creative process (`01 Discover` → `05 Evolve`) featuring top-accented white cards on desktop and compact left-accented mobile cards with Montserrat ExtraBold step titles.
- `DivisionCard.tsx` — Four-column visual division cards (`compact` mode on Home with top imagery/badges and Montserrat ExtraBold titles) and full-detail cards on `/divisions`.
- `CaseCard.tsx` — Bordered `4:5` case study preview card supporting `featured` magenta offset shadow (`OMARA Furnishings`), Anton client titles, and mobile horizontal swipe snapping.
- `WorkFilterGrid.tsx` — Interactive sector + service filter grid with spring shared-element `layoutId` pills, animated grid layout, and legacy service slug alias resolution.
- `ReelPlayer.tsx` — Scroll-settling (`useScroll` + `useTransform`) showcase frame supporting viewport-gated muted MP4 loops (`IntersectionObserver`), click-to-load YouTube facade embeds, poster images, and light-paper Brand Kit slot cards (`SteppedStripes`) when `posterSrc` is omitted.
- `Reveal.tsx` — Scroll slide wrapper keeping SSR HTML visible when JavaScript is disabled.

## Forms, SEO & Tracking
- `EnquiryForm.tsx` — Light paper project enquiry form (React Hook Form + Zod + `submitEnquiryAction` + `generate_lead` event + WhatsApp handoff; semantic rose errors; `16px` mobile inputs to prevent iOS focus zoom).
- `JoinForm.tsx` — Light paper collaborator registration form (React Hook Form + Zod + `submitRegistrationAction` + `collaborator_signup` event + WhatsApp handoff).
- `TrackedLink.tsx` — Automatic `whatsapp_click` and `phone_click` dispatcher.
- `CaseViewTracker.tsx` — Fires `view_case` on case study mount.
- `AnalyticsScripts.tsx` — Loads GA4 (`GoogleAnalytics`) and Meta Pixel when configured.
- `JsonLd.tsx` — Outputs root `@graph` (`LocalBusiness` with `Tridal Apartment` address + `WebSite`) structured data.
- `PageJsonLd.tsx` — Clean per-route JSON-LD injector outputting `@graph` schemas (`BreadcrumbList`, `Service`, `CreativeWork`, `ItemList`, `AboutPage`, `ContactPage`, `CollectionPage`, `VideoObject`).
