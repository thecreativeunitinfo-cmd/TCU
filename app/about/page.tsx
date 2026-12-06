import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";

export const metadata = buildPageMetadata({
  title: "About",
  description: `Learn about ${siteConfig.name}, led by ${siteConfig.founder.fullAttribution} in Chhatrapati Sambhajinagar (Aurangabad), serving Pune, Mumbai, and Nashik.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {/* Header */}
      <header className="max-w-4xl space-y-5 border-b border-white/15 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-orange">
          {siteConfig.about.eyebrow}
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-ink sm:text-5xl lg:text-6xl">
          {siteConfig.about.headline}
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          {siteConfig.about.lead}
        </p>
      </header>

      {/* Philosophy & Studio Visual */}
      <section className="grid gap-12 border-b border-white/15 py-12 sm:py-16 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Our Philosophy
          </h2>
          {siteConfig.about.philosophy.map((para) => (
            <p key={para} className="text-base leading-relaxed text-ink-muted">
              {para}
            </p>
          ))}
          <blockquote className="border-l-4 border-stack-yellow pl-5 font-editorial text-2xl italic text-ink">
            &ldquo;{siteConfig.tagline}&rdquo;
          </blockquote>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-white/15 bg-surface lg:col-span-6">
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <Image
              src={siteConfig.about.officeImageSrc}
              alt={siteConfig.about.officeImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          <figcaption className="border-t border-white/12 px-4 py-3 text-xs text-mist">
            {siteConfig.about.officeCaption}
          </figcaption>
        </figure>
      </section>

      {/* Three Pillars */}
      <section className="border-b border-white/15 py-12 sm:py-16">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-teal">
            How We Operate
          </p>
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Three Core Pillars
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {siteConfig.about.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-2xl border border-white/15 bg-surface p-6"
            >
              <span className="font-mono text-xs font-bold text-stack-yellow">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Founder Profile */}
      <section className="pt-12 sm:pt-16">
        <div className="tcu-stack-subtle rounded-2xl border border-white/15 bg-surface p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-magenta">
                Leadership
              </p>
              <h2 className="font-display text-4xl uppercase leading-none text-ink">
                {siteConfig.founder.name}
              </h2>
              <p className="font-editorial text-xl italic text-stack-yellow">
                {siteConfig.founder.title}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="text-base leading-relaxed text-ink-muted">
                {siteConfig.founder.bio}
              </p>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-mist">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.founder.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/15 bg-bg px-3.5 py-1.5 text-xs font-medium text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-stack-orange px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow"
                >
                  Connect with our studio
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
