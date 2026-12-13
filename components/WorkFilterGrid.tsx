"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { brands, getSectorsFromBrands } from "@/content/brands";
import { cases } from "@/content/cases";
import { getServiceBySlug, services } from "@/content/services";
import { CaseCard } from "@/components/CaseCard";

export function WorkFilterGrid() {
  const searchParams = useSearchParams();
  const initialSector = searchParams.get("sector") || "all";
  const initialServiceParam = searchParams.get("service") || "all";
  const resolvedInitialService =
    initialServiceParam === "all"
      ? "all"
      : getServiceBySlug(initialServiceParam)?.slug || "all";
  const sectors = useMemo(() => getSectorsFromBrands(), []);
  const [selectedSector, setSelectedSector] = useState(
    sectors.some((s) => s.slug === initialSector) ? initialSector : "all"
  );
  const [selectedService, setSelectedService] = useState(resolvedInitialService);

  // Only list service filters that actually appear in the brand/case data.
  const activeServices = useMemo(() => {
    const usedSlugs = new Set<string>();
    for (const b of brands) {
      for (const s of b.servicesDelivered) {
        const canonical = getServiceBySlug(s)?.slug ?? s;
        usedSlugs.add(canonical);
      }
    }
    return services.filter((s) => usedSlugs.has(s.slug));
  }, []);

  const selectedServiceSlugs = useMemo(() => {
    if (selectedService === "all") return null;
    const match = getServiceBySlug(selectedService);
    return new Set([selectedService, ...(match?.legacySlugs ?? [])]);
  }, [selectedService]);

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      const sectorMatch =
        selectedSector === "all" || item.sectorSlug === selectedSector;
      const serviceMatch =
        !selectedServiceSlugs ||
        item.servicesDelivered.some((s) => selectedServiceSlugs.has(s));
      return sectorMatch && serviceMatch;
    });
  }, [selectedSector, selectedServiceSlugs]);

  const filteredProfiles = useMemo(() => {
    return brands.filter((b) => {
      if (b.hasFullCase) return false;
      const sectorMatch =
        selectedSector === "all" || b.sectorSlug === selectedSector;
      const serviceMatch =
        !selectedServiceSlugs ||
        b.servicesDelivered.some((s) => selectedServiceSlugs.has(s));
      return sectorMatch && serviceMatch;
    });
  }, [selectedSector, selectedServiceSlugs]);

  const totalMatches = filteredCases.length + filteredProfiles.length;

  return (
    <div className="space-y-12">
      {/* Filter Controls derived strictly from brand & service data */}
      <div className="space-y-5 rounded-2xl border border-white/15 bg-surface p-4 sm:p-6">
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">
            Filter by sector
          </p>
          <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedSector("all")}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition sm:px-4 sm:text-xs sm:tracking-[0.12em] ${
                selectedSector === "all"
                  ? "border-lime bg-lime text-navy"
                  : "border-white/20 bg-navy text-ink-muted hover:border-lime/50 hover:text-ink"
              }`}
            >
              All Sectors ({brands.length})
            </button>
            {sectors.map((sector) => (
              <button
                key={sector.slug}
                type="button"
                onClick={() => setSelectedSector(sector.slug)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition sm:px-4 sm:text-xs sm:tracking-[0.12em] ${
                  selectedSector === sector.slug
                    ? "border-lime bg-lime text-navy"
                    : "border-white/20 bg-navy text-ink-muted hover:border-lime/50 hover:text-ink"
                }`}
              >
                {sector.name} ({sector.count})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 border-t border-white/10 pt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-mist">
            Filter by service
          </p>
          <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedService("all")}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedService === "all"
                  ? "border-stack-teal bg-stack-teal text-navy font-bold"
                  : "border-white/20 bg-navy text-ink-muted hover:border-white/45 hover:text-ink"
              }`}
            >
              All Services
            </button>
            {activeServices.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => setSelectedService(service.slug)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedService === service.slug
                    ? "border-stack-teal bg-stack-teal text-navy font-bold"
                    : "border-white/20 bg-navy text-ink-muted hover:border-white/45 hover:text-ink"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {totalMatches === 0 ? (
        <div className="rounded-2xl border border-white/15 bg-surface p-10 text-center">
          <p className="font-display text-2xl uppercase text-ink">
            No matching brand collaborations for this combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSector("all");
              setSelectedService("all");
            }}
            className="mt-4 rounded-full bg-lime px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-navy transition hover:bg-white"
          >
            Reset filters
          </button>
        </div>
      ) : null}

      {/* Full Case Studies */}
      {filteredCases.length > 0 ? (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-white/12 pb-3">
            <h2 className="font-display text-2xl uppercase tracking-wide text-ink sm:text-3xl">
              Featured Case Studies
            </h2>
            <span className="font-mono text-xs text-mist">
              {filteredCases.length} {filteredCases.length === 1 ? "case" : "cases"}
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Remaining Brand Collaborations (Text-only profiles, zero client logos) */}
      {filteredProfiles.length > 0 ? (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-white/12 pb-3">
            <h2 className="font-display text-2xl uppercase tracking-wide text-ink sm:text-3xl">
              Brand Retainer Profiles
            </h2>
            <span className="font-mono text-xs text-mist">
              {filteredProfiles.length}{" "}
              {filteredProfiles.length === 1 ? "brand" : "brands"}
            </span>
          </div>
          <div className="divide-y divide-white/12 overflow-hidden rounded-2xl border border-white/14 bg-surface">
            {filteredProfiles.map((brand) => (
              <div
                key={brand.slug}
                className="grid items-center gap-3 p-4 sm:grid-cols-12 sm:gap-4 sm:px-5"
              >
                <div className="min-w-0 sm:col-span-4">
                  <h3 className="font-display text-xl uppercase tracking-wide text-ink sm:text-2xl">
                    {brand.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    {brand.sector}
                  </p>
                </div>

                <p className="text-sm text-ink-muted sm:col-span-5">{brand.note}</p>

                <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                  {brand.instagramUrl ? (
                    <a
                      href={brand.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-stack-teal transition hover:text-lime"
                    >
                      {brand.instagramHandle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-lime transition hover:text-white"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
