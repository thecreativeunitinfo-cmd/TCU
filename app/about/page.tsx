import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { divisions } from "@/content/divisions";
import { DivisionCard } from "@/components/DivisionCard";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "About Us & Channels — Creative Studio in Chhatrapati Sambhajinagar",
  description: `Founded in 2026 and led by ${siteConfig.founder.name}, The Creative Unit partners with brands across Maharashtra through @thecreativeunit.in, @inside.tcu, and @unfiltered.tcu.`,
  path: "/about",
  keywords: [
    "Shubham S. Toke",
    "Tridal Apartment Naralibag",
    "creative unit Chhatrapati Sambhajinagar",
    "retail brand growth partner Maharashtra",
    "@thecreativeunit.in",
    "@inside.tcu",
    "@unfiltered.tcu",
  ],
  ogImagePath: "/about/opengraph-image",
});

const PILLAR_COLORS = ["#0466D1", "#EE00AE", "#F06522"] as const;

export default function AboutPage() {
  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          buildWebPageSchema({
            name: `About ${siteConfig.name}`,
            description: siteConfig.about.lead,
            path: "/about",
            pageType: "AboutPage",
          }),
        ]}
      />

      {/* Band 1: Asymmetric Editorial Header + Navy Vision Contrast Card */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <header className="space-y-5 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                {siteConfig.about.eyebrow}
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                {siteConfig.about.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {siteConfig.about.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#channels"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
                >
                  Instagram channels
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#leadership"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
                >
                  Leadership
                </a>
              </div>
            </header>

            <div className="lg:col-span-5">
              <div className="tcu-offset-magenta overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-navy text-white">
                <div
                  className="grid h-1.5 w-full grid-cols-6"
                  aria-hidden="true"
                >
                  <div className="bg-stack-orange" />
                  <div className="bg-stack-red" />
                  <div className="bg-stack-teal" />
                  <div className="bg-stack-yellow" />
                  <div className="bg-stack-magenta" />
                  <div className="bg-stack-purple" />
                </div>
                <div className="space-y-4 p-6 sm:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">
                    Our Vision · {siteConfig.tagline}
                  </p>
                  <p className="font-display text-2xl uppercase leading-[1.06] text-white sm:text-3xl">
                    {siteConfig.vision}
                  </p>
                  <div className="border-t border-white/15 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/65">
                      Established Jan 2026 · Serving
                    </p>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-white/90">
                      {siteConfig.contact.citiesServed.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Studio Visual & Agency Philosophy Split */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <figure className="tcu-offset-blue overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-white lg:col-span-6">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={siteConfig.about.officeImageSrc}
                    alt={siteConfig.about.officeImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-start gap-2 border-t border-navy/12 bg-white px-4 py-3 text-xs font-medium text-ink-muted">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.about.officeCaption}</span>
                </figcaption>
              </figure>

              <div className="space-y-5 lg:col-span-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                    Why One Embedded Unit
                  </p>
                  <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl">
                    Built To Replace Disconnected Freelance Handoffs.
                  </h2>
                </div>

                {siteConfig.about.philosophy.map((para) => (
                  <p
                    key={para}
                    className="text-sm leading-relaxed text-ink-muted sm:text-base"
                  >
                    {para}
                  </p>
                ))}

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <div className="rounded-[12px] border-[1.5px] border-navy/15 bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
                      Home Studio
                    </p>
                    <p className="mt-1 font-sans text-sm font-extrabold text-navy">
                      Naralibag, Chhatrapati Sambhajinagar
                    </p>
                  </div>
                  <div className="rounded-[12px] border-[1.5px] border-navy/15 bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-magenta">
                      Focus
                    </p>
                    <p className="mt-1 font-sans text-sm font-extrabold text-navy">
                      {siteConfig.positioning}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 3: Three Core Pillars */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                How We Operate
              </p>
              <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                Three Core Pillars
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {siteConfig.about.pillars.map((pillar, idx) => (
                <article
                  key={pillar.number}
                  className="overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-paper transition duration-200 hover:-translate-y-1 hover:border-blue hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="block h-1.5 w-full"
                    style={{
                      backgroundColor:
                        PILLAR_COLORS[idx % PILLAR_COLORS.length],
                    }}
                  />
                  <div className="p-6 sm:p-7">
                    <span className="font-display text-3xl text-blue">
                      {pillar.number}
                    </span>
                    <h3 className="mt-3 font-sans text-xl font-extrabold leading-snug text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 4: Channels & Instagram Accounts */}
      <section
        id="channels"
        className="tcu-lazy-section scroll-mt-24 border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Channels &amp; Instagram Accounts
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl lg:text-5xl">
                  Our Instagram Accounts &amp; Social Channels
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                One studio running dedicated social handles for client
                campaigns, behind-the-scenes culture, city events, and AI visual
                storytelling.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {divisions.map((channel, idx) => (
              <DivisionCard key={channel.slug} division={channel} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Band 5: Founder Profile */}
      <section
        id="leadership"
        className="tcu-lazy-section scroll-mt-24 border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="tcu-offset-blue overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-white">
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-navy/15 bg-navy lg:col-span-4 lg:aspect-auto lg:min-h-[420px] lg:border-r lg:border-b-0">
                  <Image
                    src={siteConfig.founder.imageSrc}
                    alt={siteConfig.founder.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-8 lg:p-10">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                        Leadership
                      </p>
                      <h2 className="mt-1 font-display text-4xl uppercase leading-none text-navy sm:text-5xl">
                        {siteConfig.founder.name}
                      </h2>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue sm:text-sm">
                        {siteConfig.founder.title}
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-ink-muted">
                      {siteConfig.founder.bio}
                    </p>

                    <div>
                      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-navy">
                        Focus Areas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {siteConfig.founder.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-navy/15 bg-paper px-3.5 py-1.5 text-xs font-semibold text-navy"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-navy/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
                    >
                      Connect with our studio
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/join"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
                    >
                      Join as a collaborator
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 6: Full-Bleed Navy Conversion CTA */}
      <section className="tcu-lazy-section bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Work With The Creative Unit
            </p>
            <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
              Visit our Naralibag studio or start your brand brief online.
            </h2>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Serving brands across {siteConfig.contact.citiesServed.join(", ")}
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
          >
            Start a project brief
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
