import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServicesItemListSchema,
} from "@/lib/seo";
import { services } from "@/content/services";
import { ServiceRow } from "@/components/ServiceRow";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";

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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Services 2026 · 13 Capabilities
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Everything Your Brand Needs.{" "}
          <span className="text-blue">One Unit.</span>
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          The unit behind your brand: strategy, content, marketing, UI &amp; web, and
          production handled by one team across Chhatrapati Sambhajinagar, Pune, Mumbai,
          and Nashik.
        </p>
      </header>

      <section className="mt-4">
        {services.map((service, idx) => (
          <ServiceRow key={service.slug} service={service} index={idx} />
        ))}
      </section>

      <Reveal>
        <section className="tcu-offset-blue mt-14 rounded-[14px] border-[1.5px] border-navy bg-navy p-7 text-white sm:p-10 lg:p-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Custom Retainer Scope
            </p>
            <h2 className="font-display text-3xl uppercase text-white">
              Looking for an ongoing monthly unit?
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              We align strategy, shoot days, design, and performance ads into one custom
              monthly scope—never cookie-cutter templates. Quotations go to each brand
              directly.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
          >
            Request a custom scope
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        </section>
      </Reveal>
    </div>
  );
}
