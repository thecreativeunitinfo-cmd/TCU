import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { brands, getSectorsFromBrands } from "@/content/brands";
import { cases } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";
import { CaseCard } from "@/components/CaseCard";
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

const STACK_COLORS = [
  "#F06522",
  "#0466D1",
  "#EE00AE",
  "#7DCDCB",
  "#EAD51B",
  "#C600EE",
];

export default function WorkPage() {
  const sectorCount = getSectorsFromBrands().length;
  const retainerProfiles = brands.filter((b) => !b.hasFullCase);

  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
          buildWebPageSchema({
            name: "Selected Work & Case Studies — The Creative Unit",
            description:
              "Portfolio of creative campaigns, reels, and retainer growth work across Maharashtra.",
            path: "/work",
            pageType: "CollectionPage",
          }),
        ]}
      />

      {/* Header + Verified Portfolio Index Strip */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <header className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Selected Proof &amp; Client Roster
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Work That Builds Real Showroom &amp; Digital Recall.
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                Deep-dive production case studies and ongoing creative retainers across
                Maharashtra—every brand entry reflects real collaborations with our studio.
              </p>
            </header>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/clients"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
              >
                Browse by sector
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

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper px-4 py-4">
              <p className="font-display text-3xl text-blue">{brands.length}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Brand Partners
              </p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper px-4 py-4">
              <p className="font-display text-3xl text-blue">{cases.length}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Full Case Studies
              </p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper px-4 py-4">
              <p className="font-display text-3xl text-blue">{sectorCount}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Industry Sectors
              </p>
            </div>
            <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper px-4 py-4">
              <p className="font-display text-3xl text-blue">
                {siteConfig.contact.citiesServed.length}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                Cities Served
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-baseline justify-between border-b border-navy/12 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Full Documentation
              </p>
              <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
                Featured Case Studies
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-blue">
              {cases.length} cases
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((item, idx) => (
              <CaseCard
                key={item.slug}
                item={item}
                index={idx}
                featured={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Retainer Profiles */}
      <section className="tcu-lazy-section border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-baseline justify-between border-b border-navy/12 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Active Collaborations
              </p>
              <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
                Brand Retainer Profiles
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-blue">
              {retainerProfiles.length} brands
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {retainerProfiles.map((brand, idx) => {
              const accent = STACK_COLORS[idx % STACK_COLORS.length];
              return (
                <article
                  key={brand.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.25)] active:translate-y-0 active:scale-[0.985]"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="block h-1 w-full"
                      style={{ backgroundColor: accent }}
                    />
                    <div className="space-y-2.5 p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
                        {brand.sector}
                      </p>
                      <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy">
                        {brand.name}
                      </h3>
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
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-navy/10 bg-paper/60 px-5 py-3 text-xs">
                    {brand.instagramUrl ? (
                      <a
                        href={brand.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-navy transition hover:text-blue"
                      >
                        {brand.instagramHandle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-ink-muted">
                        Direct studio collaboration
                      </span>
                    )}

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Strip */}
      <section className="tcu-lazy-section bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              Start Your Campaign
            </p>
            <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
              Want a repeatable content &amp; growth unit for your category?
            </h2>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Share your launch timeline or monthly retainer goals and we will reply with a
              tailored studio plan.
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
