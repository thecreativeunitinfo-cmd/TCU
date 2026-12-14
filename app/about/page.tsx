import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "About Us — Creative Studio in Chhatrapati Sambhajinagar",
  description: `Founded in 2026 and led by ${siteConfig.founder.name}, The Creative Unit partners with brands across Chhatrapati Sambhajinagar, Pune, Mumbai, and Nashik.`,
  path: "/about",
  keywords: [
    "Shubham S. Toke",
    "Tridal Apartment Naralibag",
    "creative unit Chhatrapati Sambhajinagar",
    "retail brand growth partner Maharashtra",
  ],
  ogImagePath: "/about/opengraph-image",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
      {/* Header */}
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          {siteConfig.about.eyebrow}
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          {siteConfig.about.headline}
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          {siteConfig.about.lead}
        </p>
      </header>

      {/* Philosophy & Studio Visual */}
      <Reveal>
        <section className="grid gap-12 border-b border-navy/12 py-12 sm:py-16 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-display text-3xl uppercase tracking-wide text-navy sm:text-4xl">
              Our Philosophy
            </h2>
            {siteConfig.about.philosophy.map((para) => (
              <p
                key={para}
                className="text-base leading-relaxed text-ink-muted"
              >
                {para}
              </p>
            ))}
            {/* Navy Vision Box matching Brand Guidelines p. 2 */}
            <div className="tcu-offset-magenta rounded-[14px] border-[1.5px] border-navy bg-navy p-6 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lime">
                Our Vision · {siteConfig.tagline}
              </p>
              <p className="mt-2 font-display text-2xl uppercase leading-tight text-white sm:text-3xl">
                {siteConfig.vision}
              </p>
            </div>
          </div>

          <figure className="tcu-offset-blue overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-paper lg:col-span-6">
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={siteConfig.about.officeImageSrc}
                alt={siteConfig.about.officeImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-navy/12 bg-white px-4 py-3 text-xs font-medium text-ink-muted">
              {siteConfig.about.officeCaption}
            </figcaption>
          </figure>
        </section>
      </Reveal>

      {/* Three Pillars */}
      <Reveal>
        <section className="border-b border-navy/12 py-12 sm:py-16">
          <div className="mb-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              How We Operate
            </p>
            <h2 className="font-display text-3xl uppercase tracking-wide text-navy sm:text-4xl">
              Three Core Pillars
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {siteConfig.about.pillars.map((pillar) => (
              <article
                key={pillar.number}
                className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-6 transition duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-[0_12px_28px_-14px_rgba(4,102,209,0.22)]"
              >
                <span className="font-display text-3xl text-blue">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Founder Profile */}
      <Reveal>
        <section className="pt-12 sm:pt-16">
          <div className="tcu-offset-blue rounded-[14px] border-[1.5px] border-navy bg-white p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Leadership
                </p>
                <h2 className="font-display text-4xl uppercase leading-none text-navy">
                  {siteConfig.founder.name}
                </h2>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
                  {siteConfig.founder.title}
                </p>
              </div>

              <div className="space-y-5 lg:col-span-7">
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
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
                  >
                    Connect with our studio
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
