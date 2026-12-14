import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServicesItemListSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";

const ServicesExplorer = dynamic(
  () => import("@/components/ServicesExplorer").then((m) => m.ServicesExplorer),
  {
    loading: () => (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-72 rounded-[14px] border-[1.5px] border-navy/15 bg-white"
          />
        ))}
      </div>
    ),
  }
);

const Steps = dynamic(
  () => import("@/components/Steps").then((m) => m.Steps)
);

export const metadata = buildPageMetadata({
  title: "Services 2026 — 13 Brand, Content & Performance Capabilities",
  description:
    "Explore all 13 capabilities by The Creative Unit: Social Media Management, Brand Growth Consultancy, Performance Marketing, SEO & Meta SEO Boosting, Ad Commercials, Content Production, AI Films, Graphic Design, UI Design, Web Development, Wedding Photography, Influencer & Event Management.",
  path: "/services",
  keywords: services.map((s) => s.title),
  ogImagePath: "/services/opengraph-image",
});

export default function ServicesPage() {
  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          buildServicesItemListSchema(
            services.map((s, idx) => ({
              name: s.title,
              slug: s.slug,
              position: idx + 1,
            }))
          ),
        ]}
      />

      {/* Services Header */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <header className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Services 2026 · 13 Capabilities
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Everything Your Brand Needs. One Unit.
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                The unit behind your brand: strategy, content, marketing, UI &amp; web, and
                production handled by one team across{" "}
                {siteConfig.contact.citiesServed.join(", ")}.
              </p>
            </header>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
              >
                Start a project brief
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                See work in action
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Capabilities Grid */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesExplorer />
        </div>
      </section>

      {/* Execution Rhythm */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Unified Retainer Delivery
                </p>
                <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl">
                  Five Steps From Brief To Retention
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
              >
                How our studio works
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Steps />
          </Reveal>
        </div>
      </section>

      {/* Custom Retainer Scope CTA */}
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
                Custom Retainer Scope
              </p>
              <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
                Looking for an ongoing monthly unit?
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                We align strategy, shoot days, design, and performance ads into one custom
                monthly scope—never cookie-cutter templates. Quotations go to each brand
                directly.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
            >
              Request a custom scope
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
