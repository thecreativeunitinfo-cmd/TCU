import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { brands } from "@/content/brands";
import { WorkClientsExplorer } from "@/components/WorkClientsExplorer";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "Clients — Active Retainers & Brand Directory",
  description:
    "Browse active brand retainers and past creative collaborations across Real Estate, Retail, Renewable Energy, Entertainment, Travel, Education & Fashion.",
  path: "/clients",
  keywords: [
    ...brands.map((b) => b.name),
    "Maharashtra brand clients",
    "retail retainer clients Aurangabad",
  ],
  ogImagePath: "/clients/opengraph-image",
});

export default function ClientsPage() {
  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Clients", path: "/clients" },
          ]),
          buildWebPageSchema({
            name: "Clients & Portfolio — The Creative Unit",
            description:
              "Structured directory of active brand retainers and earlier creative collaborations across Maharashtra.",
            path: "/clients",
            pageType: "CollectionPage",
          }),
        ]}
      />

      {/* Editorial Header */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <header className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Client Directory &amp; Work
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Brands We Partner With Across Maharashtra.
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                Presented cleanly by status and industry sector—no cluttered
                logo walls. Filter between active monthly retainers and earlier
                brands we&apos;ve collaborated with.
              </p>
            </header>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                Explore Services 2026
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Structured Client & Sector Explorer */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkClientsExplorer />
        </div>
      </section>

      {/* Bottom Conversion Strip */}
      <section className="tcu-lazy-section bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Become Our Next Partner
            </p>
            <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
              Want a repeatable content &amp; growth unit for your category?
            </h2>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Share your launch timeline or monthly retainer goals and we will
              reply with a tailored studio plan.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
          >
            Send a project brief
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
