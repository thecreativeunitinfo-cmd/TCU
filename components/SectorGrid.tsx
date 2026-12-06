import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSectorsFromBrands } from "@/content/brands";

const STACK_COLORS = [
  "#F06522",
  "#FF0000",
  "#7DCDCB",
  "#EAD51B",
  "#C600EE",
];

interface SectorGridProps {
  limit?: number;
}

export function SectorGrid({ limit }: SectorGridProps) {
  const allSectors = getSectorsFromBrands();
  const visible = typeof limit === "number" ? allSectors.slice(0, limit) : allSectors;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((sector, idx) => {
        const accent = STACK_COLORS[idx % STACK_COLORS.length];
        return (
          <Link
            key={sector.slug}
            href={`/work?sector=${sector.slug}`}
            className="group flex flex-col justify-between border border-white/14 bg-surface p-6 transition hover:-translate-y-0.5 hover:border-white/35"
          >
            <div className="flex items-center justify-between">
              <span
                className="h-1.5 w-10"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs uppercase tracking-widest text-mist">
                {sector.count} {sector.count === 1 ? "brand" : "brands"}
              </span>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4">
              <h3 className="font-display text-2xl uppercase tracking-wide text-ink group-hover:text-stack-yellow">
                {sector.name}
              </h3>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-ink-muted transition group-hover:text-ink"
                aria-hidden="true"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
