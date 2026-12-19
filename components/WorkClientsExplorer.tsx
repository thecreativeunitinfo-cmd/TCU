"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { brands, getSectorsFromBrands, type BrandItem } from "@/content/brands";
import { BrandCard } from "@/components/BrandCard";

const STACK_COLORS = [
  "#F06522",
  "#0466D1",
  "#EE00AE",
  "#7DCDCB",
  "#EAD51B",
  "#C600EE",
];

type StatusFilter = "all" | "active" | "past";

const STATUS_TABS: Array<{ id: StatusFilter; label: string }> = [
  { id: "all", label: "All Partners" },
  { id: "active", label: "Active Retainers" },
  { id: "past", label: "Earlier Collaborations" },
];

export function WorkClientsExplorer() {
  const sectors = useMemo(() => getSectorsFromBrands(), []);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sectorFilter, setSectorFilter] = useState<string>("all");

  // Read initial ?sector= or #sector- filter state without auto-scrolling the page.
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const querySector = params.get("sector")?.trim();
      if (querySector) {
        const matchedSector = sectors.find(
          (s) =>
            s.slug === querySector.toLowerCase() ||
            s.name.toLowerCase() === querySector.toLowerCase()
        );
        if (matchedSector) {
          setSectorFilter(matchedSector.slug);
          setStatusFilter("all");
          return;
        }
      }

      const hash = window.location.hash;
      if (hash === "#earlier-brands") {
        setStatusFilter("past");
        return;
      }
      if (hash === "#active-brands") {
        setStatusFilter("active");
        return;
      }
      if (hash.startsWith("#sector-")) {
        const slug = hash.slice("#sector-".length);
        if (sectors.some((s) => s.slug === slug)) {
          setSectorFilter(slug);
          setStatusFilter("all");
        }
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, [sectors]);

  const filteredBrands = useMemo(() => {
    return brands.filter((brand) => {
      const matchesStatus =
        statusFilter === "all" || brand.status === statusFilter;
      const matchesSector =
        sectorFilter === "all" || brand.sectorSlug === sectorFilter;
      return matchesStatus && matchesSector;
    });
  }, [statusFilter, sectorFilter]);

  const activeItems = useMemo(
    () => filteredBrands.filter((b) => b.status === "active"),
    [filteredBrands]
  );
  const pastItems = useMemo(
    () => filteredBrands.filter((b) => b.status === "past"),
    [filteredBrands]
  );

  const renderGrid = (items: BrandItem[], withTopAccents: boolean) => (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((brand, idx) => (
        <BrandCard
          key={brand.slug}
          brand={brand}
          accentColor={
            withTopAccents ? STACK_COLORS[idx % STACK_COLORS.length] : undefined
          }
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-12">
      {/* Structured Status & Industry Filter Controls */}
      <div
        id="sectors"
        className="scroll-mt-24 space-y-5 rounded-[14px] border-[1.5px] border-navy/15 bg-white p-4 sm:p-6"
      >
        <div className="flex flex-col gap-4 border-b border-navy/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue">
            Filter Client Portfolio
          </p>

          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((tab) => {
              const selected = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`relative min-h-[40px] rounded-full border-[1.5px] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                    selected
                      ? "border-navy text-white"
                      : "border-navy/18 bg-paper text-navy hover:border-blue hover:text-blue"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="work-status-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-navy"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
            Industry Sector
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSectorFilter("all")}
              className={`min-h-[38px] rounded-full border-[1.5px] px-3.5 py-1.5 text-xs font-bold transition ${
                sectorFilter === "all"
                  ? "border-blue bg-blue text-white"
                  : "border-navy/15 bg-paper text-navy hover:border-blue hover:text-blue"
              }`}
            >
              All Sectors
            </button>
            {sectors.map((sector, idx) => {
              const active = sectorFilter === sector.slug;
              const dotColor = STACK_COLORS[idx % STACK_COLORS.length];
              return (
                <button
                  key={sector.slug}
                  type="button"
                  id={`sector-${sector.slug}`}
                  onClick={() => setSectorFilter(sector.slug)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border-[1.5px] px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-blue bg-blue text-white"
                      : "border-navy/15 bg-paper text-navy hover:border-blue hover:text-blue"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: active ? "#B0FB24" : dotColor,
                    }}
                  />
                  <span>{sector.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {filteredBrands.length === 0 ? (
        <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-white p-8 text-center">
          <p className="font-sans text-lg font-extrabold text-navy">
            No brands match this status and sector combination.
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Switch back to All Partners or clear the sector filter to browse the
            full client directory.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setSectorFilter("all");
            }}
            className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-full bg-navy px-6 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue"
          >
            Show all partners
          </button>
        </div>
      ) : null}

      {/* Section 1: Active Client Brands */}
      {activeItems.length > 0 ? (
        <section id="active-brands" className="scroll-mt-24 space-y-6">
          <div className="border-b border-navy/12 pb-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Ongoing Retainers
            </p>
            <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
              Active Client Brands
            </h2>
          </div>

          {renderGrid(activeItems, true)}
        </section>
      ) : null}

      {/* Section 2: Earlier Brand Collaborations */}
      {pastItems.length > 0 ? (
        <section id="earlier-brands" className="scroll-mt-24 space-y-6">
          <div className="border-b border-navy/12 pb-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Earlier Collaborations
            </p>
            <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-navy sm:text-3xl">
              Brands We&apos;ve Worked With
            </h2>
          </div>

          {renderGrid(pastItems, false)}
        </section>
      ) : null}
    </div>
  );
}
