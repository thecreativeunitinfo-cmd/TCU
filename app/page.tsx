import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServicesItemListSchema,
  buildVideoObjectSchema,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cases } from "@/content/cases";
import { divisions } from "@/content/divisions";
import { Hero } from "@/components/Hero";
import { HashRedirect } from "@/components/HashRedirect";
import { NameMarquee } from "@/components/NameMarquee";
import { Reveal } from "@/components/Reveal";
import { TrackedLink } from "@/components/TrackedLink";
import { PageJsonLd } from "@/components/PageJsonLd";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const ReelPlayer = dynamic(
  () => import("@/components/ReelPlayer").then((m) => m.ReelPlayer),
  {
    loading: () => (
      <div className="aspect-video w-full rounded-[14px] border-[1.5px] border-navy/15 bg-white" />
    ),
  }
);

const ServiceRow = dynamic(() =>
  import("@/components/ServiceRow").then((m) => m.ServiceRow)
);

const SectorGrid = dynamic(() =>
  import("@/components/SectorGrid").then((m) => m.SectorGrid)
);

const CaseCard = dynamic(() =>
  import("@/components/CaseCard").then((m) => m.CaseCard)
);

const Steps = dynamic(() => import("@/components/Steps").then((m) => m.Steps));

const DivisionCard = dynamic(() =>
  import("@/components/DivisionCard").then((m) => m.DivisionCard)
);

export const metadata = buildPageMetadata({
  title: siteConfig.name,
  description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.`,
  path: "/",
  keywords: [
    "The unit behind your brand",
    "retail brand management agency",
    "Meta and Google Ads agency Aurangabad",
    "AI film production Chhatrapati Sambhajinagar",
  ],
  ogImagePath: "/opengraph-image",
});

export default function HomePage() {
  const featuredCases = cases.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
          buildWebPageSchema({
            name: `${siteConfig.name} — ${siteConfig.positioning}`,
            description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Chhatrapati Sambhajinagar, Pune, Mumbai, and Nashik.`,
            path: "/",
          }),
          buildVideoObjectSchema({
            name: siteConfig.showreel.title,
            description: siteConfig.showreel.description,
            thumbnailPath: siteConfig.showreel.posterSrc,
            contentPath: siteConfig.showreel.videoSrc,
            path: "/",
          }),
          buildServicesItemListSchema(
            services.map((s, idx) => ({
              name: s.title,
              slug: s.slug,
              position: idx + 1,
            }))
          ),
        ]}
      />
      <HashRedirect />
      <Hero />

      {/* Agency Showreel */}
      <section
        id="agency-showreel"
        className="tcu-lazy-section scroll-mt-24 border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-6 pb-8 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  {siteConfig.showreel.eyebrow}
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  {siteConfig.showreel.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5">
                {siteConfig.showreel.description}
              </p>
            </div>

            <ReelPlayer
              title="The Creative Unit Agency Showreel"
              posterSrc={siteConfig.showreel.posterSrc}
              posterAlt={siteConfig.showreel.posterAlt}
              videoSrc={siteConfig.showreel.videoSrc}
              youtubeId={siteConfig.showreel.youtubeId}
              aspect="16:9"
              badge={siteConfig.showreel.durationLabel}
              caption="Studio films, showroom reels and AI visual production"
            />
          </Reveal>
        </div>
      </section>

      {/* Services 2026 — 4-Column Cards + Custom Retainer Scope CTA */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 pb-8 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Services 2026
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Everything Your Brand Needs. One Unit.
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                  The unit behind your brand: strategy, content, marketing and
                  production, handled by one team.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                Explore full scopes
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
              {services.map((service, idx) => (
                <ServiceRow
                  key={service.slug}
                  service={service}
                  variant="card"
                  index={idx}
                />
              ))}
            </div>

            {/* Custom Retainer Scope Navy Callout */}
            <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[14px] bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8 lg:px-10">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime">
                  Custom Retainer Scope
                </p>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white sm:text-3xl">
                  Looking for an ongoing monthly unit?
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-white/75">
                  We tailor monthly deliverables to your shoot frequency,
                  channels, and campaign goals across Chhatrapati Sambhajinagar,
                  Pune, Mumbai, and Nashik.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
              >
                Plan a retainer
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries + Full-Bleed Name Marquee */}
      <section className="tcu-lazy-section bg-white pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Industries
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Sectors We Partner With
                </h2>
              </div>
              <Link
                href="/clients"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
              >
                Explore all client sectors
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <SectorGrid variant="pills" limit={6} />
          </Reveal>
        </div>
      </section>

      <NameMarquee />

      {/* Selected Work */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Selected Work
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Proof Across Categories
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex min-h-[42px] w-fit items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                View all cases &amp; brands
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Mobile horizontal swipe track, Desktop 3-column grid */}
            <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
              {featuredCases.map((item, idx) => (
                <CaseCard
                  key={item.slug}
                  item={item}
                  index={idx}
                  featured={idx === 0}
                  className="w-[82vw] shrink-0 snap-start sm:w-[68vw] md:w-auto md:shrink"
                />
              ))}
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-blue md:hidden">
              <span>
                Swipe for {featuredCases[1]?.brandName ?? "more cases"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
          </Reveal>
        </div>
      </section>

      {/* How We Work */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-paper py-12 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                How We Work
              </p>
              <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                Five Steps From Brief To Retention
              </h2>
            </div>

            <Steps />
          </Reveal>
        </div>
      </section>

      {/* Creative Divisions — 4-Column Visual Grid */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Creative Divisions
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Four Lenses Inside One Unit
                </h2>
              </div>
              <Link
                href="/divisions"
                className="inline-flex min-h-[42px] w-fit items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                Explore all divisions
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {divisions.map((division, idx) => (
                <DivisionCard
                  key={division.slug}
                  division={division}
                  compact
                  index={idx}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Collaborator Network Band */}
      <section className="tcu-lazy-section bg-paper py-12 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Collaborator Network
            </p>
            <h2 className="font-display text-3xl uppercase leading-tight text-navy sm:text-4xl">
              Creators, Cinematographers, Editors, Designers &amp; Developers —
              Join The Unit.
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Work with our crew on shoots and digital campaigns across{" "}
              {siteConfig.contact.citiesServed.join(", ")}.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
          >
            Register as a collaborator
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Six-Colour Horizontal Transition Rule */}
      <div aria-hidden="true" className="grid h-1.5 w-full grid-cols-6">
        <div className="bg-stack-orange" />
        <div className="bg-stack-red" />
        <div className="bg-stack-teal" />
        <div className="bg-stack-yellow" />
        <div className="bg-stack-magenta" />
        <div className="bg-stack-purple" />
      </div>

      {/* Start a Conversation — Full-Bleed Navy Band with Lime Highlight */}
      <section className="tcu-lazy-section border-b border-white/10 bg-navy py-14 text-white sm:py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
                  {siteConfig.homeCta.eyebrow}
                </p>
                <h2 className="font-display text-3xl uppercase leading-[0.98] text-white sm:text-4xl lg:text-5xl">
                  {siteConfig.homeCta.headline}
                </h2>
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {siteConfig.homeCta.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
                >
                  Send a project brief
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <TrackedLink
                  href={buildWhatsAppUrl(
                    "Hi The Creative Unit, let's discuss a brand campaign."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventParams={{ location: "home_cta" }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-white/30 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-lime hover:text-lime sm:w-auto"
                >
                  WhatsApp Studio
                  <ArrowUpRight className="h-4 w-4" />
                </TrackedLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
