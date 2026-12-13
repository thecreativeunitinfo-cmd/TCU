import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cases } from "@/content/cases";
import { divisions } from "@/content/divisions";
import { Hero } from "@/components/Hero";
import { HashRedirect } from "@/components/HashRedirect";
import { ReelPlayer } from "@/components/ReelPlayer";
import { ServiceRow } from "@/components/ServiceRow";
import { SectorGrid } from "@/components/SectorGrid";
import { NameMarquee } from "@/components/NameMarquee";
import { CaseCard } from "@/components/CaseCard";
import { Steps } from "@/components/Steps";
import { DivisionCard } from "@/components/DivisionCard";
import { Reveal } from "@/components/Reveal";
import { SteppedStripes } from "@/components/SteppedStripes";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: siteConfig.name,
  description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.`,
  path: "/",
});

export default function HomePage() {
  const featuredCases = cases.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <>
      <HashRedirect />
      <Hero />

      {/* Agency Showreel Section */}
      <section
        id="agency-showreel"
        className="border-b border-navy/12 bg-paper py-12 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-end gap-6 pb-10 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  01 · {siteConfig.showreel.eyebrow}
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  {siteConfig.showreel.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5">
                {siteConfig.showreel.description}
              </p>
            </div>

            <div className="tcu-offset-magenta rounded-[14px]">
              <ReelPlayer
                title="The Creative Unit Agency Showreel"
                posterSrc={siteConfig.showreel.posterSrc}
                posterAlt={siteConfig.showreel.posterAlt}
                videoSrc={siteConfig.showreel.videoSrc}
                youtubeId={siteConfig.showreel.youtubeId}
                aspect="16:9"
                badge={siteConfig.showreel.durationLabel}
                caption="Compiled studio films, showroom reels & AI visual production"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services 2026 Poster Grid */}
      <section className="border-b border-navy/12 bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-navy/12 pb-7 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  02 · Services 2026
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Everything Your Brand Needs.{" "}
                  <span className="text-blue">One Unit.</span>
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                  The unit behind your brand: strategy, content, marketing and production, handled
                  by one team.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
              >
                Explore full scopes
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {services.map((service, idx) => (
                <ServiceRow
                  key={service.slug}
                  service={service}
                  variant="card"
                  index={idx}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sectors Served */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  03 · Industries
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Sectors We Partner With
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
              >
                Filter work by sector
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <SectorGrid limit={6} />
          </Reveal>
        </div>
      </section>

      {/* Dual Client Name Marquee Contrast Band */}
      <NameMarquee />

      {/* Selected Work */}
      <section className="border-b border-navy/12 bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  04 · Selected Work
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Proof Across Categories
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
              >
                View all cases &amp; brands
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredCases.map((item, idx) => (
                <CaseCard key={item.slug} item={item} index={idx} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Five-Step Approach */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                05 · How We Work
              </p>
              <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                Five Steps From Brief To Retention
              </h2>
            </div>

            <Steps />
          </Reveal>
        </div>
      </section>

      {/* Four Creative Divisions */}
      <section className="border-b border-navy/12 bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  06 · Creative Divisions
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Four Lenses Inside One Unit
                </h2>
              </div>
              <Link
                href="/divisions"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
              >
                Explore all divisions
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      {/* Collaborator Band */}
      <section className="border-b border-navy/12 bg-paper py-14 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Collaborator Network
            </p>
            <h2 className="font-display text-3xl uppercase leading-tight text-navy sm:text-4xl">
              Creators, Cinematographers, Editors, Designers &amp; Developers — Join The Unit.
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

      {/* Final CTA — Brand Kit Navy Offset Panel carrying Lime Highlight */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="tcu-offset-blue relative overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-navy p-6 text-white sm:p-10 lg:p-14">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl space-y-4">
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
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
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
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-lime hover:text-lime sm:w-auto"
                  >
                    WhatsApp Studio
                    <ArrowUpRight className="h-4 w-4" />
                  </TrackedLink>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <SteppedStripes align="right" className="w-56 sm:w-80" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
