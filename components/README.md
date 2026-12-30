# `components/` — Reusable UI & Motion Components

All copy and data are imported from `content/` rather than hardcoded inside components. Cards use Brand Kit `14px` corners (`rounded-[14px]`) with crisp `1.5px` borders (`border-navy/15`) and offset shadow layers on light `#FFFFFF` / `#F4F7FB` surfaces paired with `#00112C` navy contrast sections.

## Layout, Motion & Chrome

- `MotionProvider.tsx` — Root `<MotionConfig reducedMotion="user">` wrapper respecting system accessibility preferences.
- `ClientChrome.tsx` — Mounts `RouteScrollManager` (restores exact `sessionStorage` scroll position on browser refresh/reload while resetting client-side route transitions to top without auto-scrolling down), `FirstVisitLoader` directly (no lazy-chunk flash), and dynamically code-splits floating chrome (`WhatsAppFab`, `AnalyticsScripts`) via `next/dynamic` (`ssr: false`).
- `Nav.tsx` — Sticky crisp white glass `max-w-7xl` header with official `tcu-logo-dark.png`, spring `layoutId` active underline, lazily loaded `MobileMenu` (mounted only after user click), and bottom `ScrollSpectrumBar`.
- `ScrollSpectrumBar.tsx` — Live six-colour TCU brand ribbon scroll-progress bar driven by `useScroll()` + `useSpring()` over a subtle guide track.
- `SteppedStripes.tsx` — Animated 6-layer stepped horizontal bars (`orange`, `red`, `teal`, `yellow`, `magenta`, `purple`) derived from the `"unit."` stack motif.
- `MobileMenu.tsx` — Animated (`AnimatePresence`) light full-screen scrollable mobile drawer with staggered link entrance (`Escape` close, `44px` tap targets, Start-a-project / WhatsApp / Call CTAs) reading the 6 unique routes directly from `siteConfig.nav`.
- `Footer.tsx` — `#00112C` navy contrast band with 6-layer spectrum bar, lazy-loaded `tcu-logo-light.png`, `#B0FB24` lime highlights, navigation, channel links, studio contact, developer attribution (`Yash Ghodele` → `https://yash-ghodele.pages.dev/`), and `/privacy` link.
- `WhatsAppFab.tsx` — Floating `#00112C` + `#B0FB24` WhatsApp action wrapped in `TrackedLink`.
- `FirstVisitLoader.tsx` — Pre-paint first-visit splash screen (`tcu-logo-dark.png` + CSS 6-colour bar reveal) activated before first paint via `html.tcu-loading` (`sessionStorage`), synced to `performance.now()` (~`720ms` total from page open + `260ms` exit), and hidden immediately on repeat visits or `prefers-reduced-motion`.
- `HashRedirect.tsx` — Redirects legacy `/#about`, `/#services`, `/#work` (`/clients`), `/#clients`, `/#channels`, `/#divisions` (`/about`), `/#join`, and `/#contact` URLs to their App Router routes.

## Sections, Motion Graphics & Media

- `Hero.tsx` & `HeroMotionDecor.tsx` — Asymmetric light-theme split Hero featuring solid navy `"The unit behind your brand."`, unclipped SSR-visible headline, scroll-parallax portrait studio photography (`3:4`) framed in `.tcu-offset-magenta`, dual full-width 6-colour marquee ribbons, and bottom city roster.
- `ServiceRow.tsx` — Staggered animated numbered service item supporting 4-column desktop `Services 2026` grid cards (Montserrat ExtraBold `19px` titles + blue `01`–`13` Anton numbers), compact mobile numbered strips (`min-w-0` wrapping to prevent narrow-viewport overflow), and full-width detail rows (`variant="row"`).
- `ServicesExplorer.tsx` — Category-filterable interactive grid (`All`, `Strategy & Growth`, `Production & AI`, `Design & Web`, `Creators & Events`) displaying expanded deliverables, ideal-fit context, and dual scope/enquiry pills on `/services`.
- `JoinShowcase.tsx` — Interactive 8-discipline selector + onboarding split syncing role selection directly into `JoinForm` in place without auto-scrolling.
- `CopyActionButton.tsx` — Accessible one-tap copy pill with copied feedback state for studio phone, email, and Naralibag office address on `/contact`.
- `SectorGrid.tsx` — Supports both compact inline industry pill clusters (`variant="pills"` on Home) and sector filter cards (`variant="grid"`) linking to `?sector=` filters on `/clients`.
- `NameMarquee.tsx` — `#00112C` contrast band with dual CSS marquees displaying Active Retainer brands (`lime` dot) and Earlier Collaborations (`magenta` dot) as Anton uppercase text only (wrapped cleanly under `prefers-reduced-motion`).
- `Steps.tsx` — Five-step creative process (`01 Discover` → `05 Evolve`) featuring top-accented white cards on desktop and compact left-accented mobile cards with Montserrat ExtraBold step titles.
- `DivisionCard.tsx` — Social channel & Instagram account cards (`DivisionCard`) rendered under `#channels` on `/about`.
- `WorkClientsExplorer.tsx` — Combined structured portfolio explorer on `/clients` with status tabs (`All Partners`, `Active Retainers`, `Earlier Collaborations`), sector filter chips, `?sector=` slug/name query pre-selection (opening cleanly at the top without auto-scrolling), and grouped `BrandCard` sections.
- `BrandCard.tsx` — Text-only brand card (`status: "active" | "past"`, sector, note, deliverables, Instagram / Enquire links) rendered across `/clients` and `/services/[slug]`.
- `ReelPlayer.tsx` — Scroll-settling (`useScroll` + `useTransform`) showcase frame using an `IntersectionObserver` (`rootMargin: 240px`) to defer `.mp4` network loading until scrolled near the viewport, optional `withAudio` sound-toggle pill (used on the First Year Anniversary Showreel), plus click-to-load YouTube embeds, lazy poster images, and light-paper Brand Kit slot cards (`SteppedStripes`) when `posterSrc` is omitted.
- `Reveal.tsx` — Subtle scroll reveal wrapper (`initial={false}`) keeping all SSR HTML visible at full opacity on initial render and when JavaScript is disabled.

## Forms, SEO & Tracking

- `EnquiryForm.tsx` — Light paper project enquiry form (React Hook Form + Zod + `submitEnquiryAction` + `generate_lead` event + WhatsApp handoff; semantic rose errors; `16px` mobile inputs to prevent iOS focus zoom).
- `JoinForm.tsx` — Light paper collaborator registration form (React Hook Form + Zod + `submitRegistrationAction` + `collaborator_signup` event + WhatsApp handoff).
- `TrackedLink.tsx` — Automatic `whatsapp_click` and `phone_click` dispatcher.
- `AnalyticsScripts.tsx` — Loads GA4 (`GoogleAnalytics`) and Meta Pixel when configured.
- `JsonLd.tsx` — Outputs root `@graph` (`LocalBusiness`, `Person` profiles for `Shubham S. Toke` and `Yash Ghodele`, team/founder `ImageObject` entities, and `WebSite`) structured data.
- `PageJsonLd.tsx` — Clean per-route JSON-LD injector outputting `@graph` schemas (`BreadcrumbList`, `ImageObject`, `Service`, `ItemList`, `AboutPage`, `ContactPage`, `CollectionPage`, `VideoObject`).
