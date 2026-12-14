import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { brands, getBrandsGroupedBySector } from "@/content/brands";
import { cases } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: `Clients & Sectors (${brands.length} Brands)`,
  description:
    "Explore the brands partnered with The Creative Unit across Fashion & Apparel, Lifestyle & Retail, Entertainment, Real Estate, Travel, Renewable Energy, Education, Healthcare, and Food & Hospitality.",
  path: "/clients",
  keywords: [
    ...brands.map((b) => b.name),
    "Maharashtra brand clients",
    "retail retainer clients Aurangabad",
  ],
  ogImagePath: "/clients/opengraph-image",
});

const STACK_COLORS = [
  "#0466D1",
  "#EE00AE",
  "#F06522",
  "#7DCDCB",
  "#EAD51B",
  "#C600EE",
];

export default function ClientsPage() {
  const groups = getBrandsGroupedBySector();

  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Clients", path: "/clients" },
          ]),
          buildWebPageSchema({
            name: `Client Directory — The Creative Unit (${brands.length} Brands)`,
            description:
              "Brand partners across Fashion, Lifestyle Retail, Entertainment, Real Estate, Travel, and Renewable Energy.",
            path: "/clients",
            pageType: "CollectionPage",
          }),
        ]}
      />

      {/* Directory Header + Quick Sector Jump Bar */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <header className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Client Directory ({brands.length} Brands · {groups.length} Sectors)
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Brands Who Trust The Creative Unit.
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                Presented cleanly by name and sector—no cluttered logo walls. Jump to any
                industry below, open a full case study, or visit their live Instagram handle.
              </p>
            </header>

            <Link
              href="/work"
              className="inline-flex min-h-[46px] w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
            >
              Explore selected work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <nav
            aria-label="Jump to industry sector"
            className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-navy/12 pt-6"
          >
            {groups.map((group) => (
              <a
                key={group.sectorSlug}
                href={`#sector-${group.sectorSlug}`}
                className="group inline-flex min-h-[40px] items-center gap-2.5 rounded-full border-[1.5px] border-navy/15 bg-paper px-4 py-2 text-xs font-bold text-navy transition hover:border-blue hover:bg-white"
              >
                <span>{group.sector}</span>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 font-mono text-[11px] font-bold text-blue transition group-hover:bg-blue group-hover:text-white">
                  {group.items.length}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Featured Full Case Studies Quick Links */}
      <section className="border-b border-navy/12 bg-paper py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Deep Dives Available
              </p>
              <h2 className="mt-1 font-display text-2xl uppercase text-navy sm:text-3xl">
                {cases.length} Full Client Case Studies
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
            >
              Open visual showcase
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cases.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-[14px] border-[1.5px] border-navy/15 bg-white p-4 transition hover:border-blue"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue">
                    {item.sector}
                  </p>
                  <p className="truncate font-sans text-base font-extrabold text-navy group-hover:text-blue">
                    {item.brandName}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/15 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Sector-Grouped Text Roster */}
      <div className="divide-y divide-navy/12">
        {groups.map((group, groupIdx) => {
          const accent = STACK_COLORS[groupIdx % STACK_COLORS.length];
          const isEven = groupIdx % 2 === 0;
          return (
            <section
              key={group.sectorSlug}
              id={`sector-${group.sectorSlug}`}
              className={`${isEven ? "bg-white" : "bg-paper"} tcu-lazy-section scroll-mt-24 py-12 sm:py-14`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-[3px]"
                      style={{ backgroundColor: accent }}
                    />
                    <h2 className="font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
                      {group.sector}
                    </h2>
                    <span className="font-mono text-xs font-bold text-blue">
                      ({group.items.length})
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
                  >
                    Enquire for {group.sector}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((brand) => (
                    <article
                      key={brand.slug}
                      className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.25)] active:translate-y-0 active:scale-[0.985]"
                    >
                      <div className="space-y-3 p-5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy">
                            {brand.name}
                          </h3>
                          {brand.hasFullCase ? (
                            <span className="shrink-0 rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-lime">
                              Case
                            </span>
                          ) : null}
                        </div>

                        <p className="text-sm leading-relaxed text-ink-muted">
                          {brand.note}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {brand.servicesDelivered.map((svcSlug) => {
                            const svc = getServiceBySlug(svcSlug);
                            return (
                              <span
                                key={svcSlug}
                                className="rounded-full border border-navy/12 bg-paper px-2.5 py-0.5 text-[11px] font-semibold text-charcoal"
                              >
                                {svc ? svc.title : svcSlug}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 bg-paper/70 px-5 py-3 text-xs">
                        {brand.instagramUrl ? (
                          <a
                            href={brand.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 break-all font-mono font-semibold text-charcoal transition hover:text-blue"
                          >
                            {brand.instagramHandle}
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-mono text-ink-muted">
                            Launch collaboration
                          </span>
                        )}

                        {brand.hasFullCase ? (
                          <Link
                            href={`/work/${brand.slug}`}
                            className="inline-flex items-center gap-1 font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
                          >
                            Case study
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Closing CTA */}
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Become Our Next Partner
            </p>
            <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
              Want your brand added to this roster?
            </h2>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Whether you run a flagship showroom in Chhatrapati Sambhajinagar or a multi-city
              brand across Maharashtra, let&apos;s plan your creative &amp; growth scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:bg-white sm:w-auto"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
