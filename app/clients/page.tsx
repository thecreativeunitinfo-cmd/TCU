import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { brands, getBrandsGroupedBySector } from "@/content/brands";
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

export default function ClientsPage() {
  const groups = getBrandsGroupedBySector();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Client Directory ({brands.length} Brands)
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Brands Who Trust The Creative Unit.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Presented cleanly by name and sector—no cluttered logo walls. Tap any brand
          handle to inspect their live Instagram presence or open a case study.
        </p>
      </header>

      <div className="mt-12 space-y-12">
        {groups.map((group) => (
          <section
            key={group.sectorSlug}
            className="border-b border-navy/12 pb-10 last:border-b-0"
          >
            <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
                {group.sector}
              </h2>
              <Link
                href={`/work?sector=${group.sectorSlug}`}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-extrabold uppercase tracking-[0.16em] text-blue hover:underline"
              >
                View sector work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((brand) => (
                <article
                  key={brand.slug}
                  className="min-w-0 flex flex-col justify-between rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-4 sm:p-5"
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-xl uppercase tracking-wide text-navy sm:text-2xl">
                      {brand.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {brand.note}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-3 text-xs">
                    {brand.instagramUrl ? (
                      <a
                        href={brand.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-all font-mono text-charcoal transition hover:text-blue"
                      >
                        {brand.instagramHandle}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="font-mono text-ink-muted">
                        Launch collaboration
                      </span>
                    )}

                    {brand.hasFullCase ? (
                      <Link
                        href={`/work/${brand.slug}`}
                        className="font-bold uppercase tracking-[0.14em] text-blue hover:text-navy"
                      >
                        Case study →
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
