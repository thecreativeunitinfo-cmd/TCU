"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getSectorsFromBrands } from "@/content/brands";

const STACK_COLORS = [
  "#0466D1",
  "#EE00AE",
  "#F06522",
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
          <motion.div
            key={sector.slug}
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/work?sector=${sector.slug}`}
              className="group flex min-h-[172px] flex-col justify-between rounded-[14px] border-[1.5px] border-navy/15 bg-white p-6 transition-colors hover:border-blue sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-1.5 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <span className="rounded-full border border-blue/20 bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-blue">
                  {sector.count} {sector.count === 1 ? "brand" : "brands"}
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between gap-4">
                <h3 className="font-display text-2xl uppercase tracking-wide text-navy transition group-hover:text-blue sm:text-[1.7rem]">
                  {sector.name}
                </h3>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
