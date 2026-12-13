import React, { Suspense } from "react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { WorkFilterGrid } from "@/components/WorkFilterGrid";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "Selected Work & Client Case Studies",
  description:
    "Explore brand case studies and retainer work across Lifestyle & Retail, Fashion & Apparel, Entertainment, Real Estate, Travel, Renewable Energy, Healthcare, Education, and Food & Hospitality.",
  path: "/work",
  keywords: [
    "OMARA Furnishings campaign",
    "Rajdarbar Menswear reels",
    "Tanwanis Kids Fun Zone marketing",
    "Sajan Sarita Millennium",
    "Jaingiri Travels",
    "Nexora Renewables",
  ],
  ogImagePath: "/work/opengraph-image",
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
          buildWebPageSchema({
            name: "Selected Work & Case Studies — The Creative Unit",
            description:
              "Sector and service filterable portfolio of creative campaigns, reels, and retainer growth work across Maharashtra.",
            path: "/work",
            pageType: "CollectionPage",
          }),
        ]}
      />
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Selected Proof &amp; Client Roster
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Work That Builds Real Showroom &amp; Digital Recall.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Filter by industry sector or service capability. Every label matches our active
          brand portfolio—never generic placeholders.
        </p>
      </header>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-8 text-sm text-ink-muted">
              Loading brand filters...
            </div>
          }
        >
          <WorkFilterGrid />
        </Suspense>
      </div>
    </div>
  );
}
