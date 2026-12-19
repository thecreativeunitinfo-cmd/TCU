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
  variant?: "grid" | "pills";
}

export function SectorGrid({ limit, variant = "grid" }: SectorGridProps) {
  const allSectors = getSectorsFromBrands();
  const visible =
    typeof limit === "number" ? allSectors.slice(0, limit) : allSectors;

  if (variant === "pills") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        {visible.map((sector, idx) => {
          const accent = STACK_COLORS[idx % STACK_COLORS.length];
          return (
            <motion.div
              key={sector.slug}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/clients?sector=${sector.slug}`}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border-[1.5px] border-navy/15 bg-white px-5 py-2.5 text-sm font-bold text-navy transition hover:border-blue hover:bg-paper"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: accent }}
                />
                <span>{sector.name}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    );
  }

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
            whileTap={{ scale: 0.98 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={`/clients?sector=${sector.slug}`}
              className="group flex min-h-[172px] flex-col justify-between rounded-[14px] border-[1.5px] border-navy/15 bg-white p-6 transition-colors hover:border-blue sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-1.5 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue">
                  Sector
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between gap-4">
                <h3 className="font-sans text-xl font-extrabold text-navy transition group-hover:text-blue sm:text-[22px]">
                  {sector.name}
                </h3>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
