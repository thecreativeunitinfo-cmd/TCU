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
  index?: number;
  featured?: boolean;
  className?: string;
}

export function CaseCard({
  item,
  index = 0,
  featured = false,
  className = "",
}: CaseCardProps) {
  return (
    <motion.article
      layout
      initial={{ y: 20, scale: 0.985 }}
      whileInView={{ y: 0, scale: 1 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index, 5) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] bg-white transition-all duration-200 hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.28)] ${
        featured
          ? "tcu-offset-magenta border-navy"
          : "border-navy/15 hover:border-blue"
      } ${className}`}
    >
      <div>
        <Link
          href={`/work/${item.slug}`}
          className="relative block aspect-[4/5] w-full overflow-hidden border-b border-navy/12 bg-paper"
        >
          <Image
            src={item.coverImage}
            alt={item.coverAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 82vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        <div className="space-y-2.5 p-5 sm:space-y-3 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs">
            <span className="font-bold uppercase tracking-[0.14em] text-blue sm:tracking-[0.16em]">
              {item.sector}
            </span>
            <span className="font-mono text-ink-muted break-all">
              {item.instagramHandle}
            </span>
          </div>

          <Link href={`/work/${item.slug}`} className="block">
            <h3 className="font-display text-2xl uppercase tracking-wide text-navy transition group-hover:text-blue sm:text-[1.7rem]">
              {item.brandName}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-ink-muted">
            {item.headline}
          </p>
        </div>
      </div>

      <div className="space-y-4 border-t border-navy/10 p-5 pt-4 sm:p-6 sm:pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.servicesDelivered.map((serviceSlug) => {
            const service = getServiceBySlug(serviceSlug);
            return (
              <span
                key={serviceSlug}
                className="rounded-full border border-navy/12 bg-paper px-3 py-1 text-[11px] font-semibold text-charcoal"
              >
                {service ? service.title : serviceSlug}
              </span>
            );
          })}
        </div>

        <Link
          href={`/work/${item.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
        >
          View case study
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
