import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import { ServiceRow } from "@/components/ServiceRow";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Digital Marketing, Performance Marketing, Creative & Graphic Design, Video & Content Production, AI-Powered Creativity, Influencer Marketing, Brand Management, and Event & Wedding Content by The Creative Unit.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <header className="max-w-4xl space-y-5 border-b border-white/15 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-teal">
          Agency Capabilities
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-ink sm:text-5xl lg:text-6xl">
          Services Built For Brand Growth &amp; Production Scale.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Every retainer and project is tailored around your showroom, market city, and
          commercial priorities across Instagram, Facebook, YouTube, Meta Ads, and Google Ads.
        </p>
      </header>

      <section className="mt-4">
        {services.map((service) => (
          <ServiceRow key={service.slug} service={service} />
        ))}
      </section>

      <section className="mt-14 rounded-2xl border border-white/15 bg-surface p-7 sm:p-10 lg:p-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl uppercase text-ink">
              Looking for an ongoing monthly unit?
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              We align strategy, shoot days, design, and performance ads into one custom
              monthly scope—never cookie-cutter templates.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-stack-orange px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow sm:w-auto"
          >
            Request a custom scope
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
