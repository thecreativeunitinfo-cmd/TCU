"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";

interface CaseCardProps {
  item: CaseStudy;
}

export function CaseCard({ item }: CaseCardProps) {
  return (
    <motion.article
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-surface transition-colors hover:border-white/40"
    >
      <div>
        <Link
          href={`/work/${item.slug}`}
          className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/12"
        >
          <Image
            src={item.coverImage}
            alt={item.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="space-y-2.5 p-4 sm:space-y-3 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-mist sm:tracking-[0.16em]">
              {item.sector}
            </span>
            <span className="font-mono text-ink-muted break-all">{item.instagramHandle}</span>
          </div>

          <Link href={`/work/${item.slug}`} className="block">
            <h3 className="font-display text-2xl uppercase tracking-wide text-ink transition group-hover:text-stack-yellow">
              {item.brandName}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-ink-muted">{item.headline}</p>
        </div>
      </div>

      <div className="space-y-4 border-t border-white/10 p-4 pt-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {item.servicesDelivered.map((serviceSlug) => {
            const service = getServiceBySlug(serviceSlug);
            return (
              <span
                key={serviceSlug}
                className="rounded-full border border-white/14 bg-bg px-3 py-1 text-[11px] font-medium text-mist"
              >
                {service ? service.title : serviceSlug}
              </span>
            );
          })}
        </div>

        <Link
          href={`/work/${item.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-stack-orange transition hover:text-stack-yellow"
        >
          View case study
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
