"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/content/services";

interface ServiceRowProps {
  service: ServiceItem;
  variant?: "row" | "card";
  index?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceRow({
  service,
  variant = "row",
  index = 0,
}: ServiceRowProps) {
  const staggerDelay = Math.min(index, 8) * 0.03;

  if (variant === "card") {
    return (
      <motion.div
        initial={{ y: 18, scale: 0.985 }}
        whileInView={{ y: 0, scale: 1 }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.4, delay: staggerDelay, ease: EASE }}
        className="min-w-0"
      >
        <Link
          href={`/services/${service.slug}`}
          className="group relative flex h-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white px-4 py-3.5 transition-colors duration-200 hover:border-blue hover:bg-paper md:flex-col md:items-stretch md:justify-between md:p-5 lg:p-6"
        >
          <span
            aria-hidden="true"
            className="hidden md:block absolute top-0 bottom-0 left-0 w-0 bg-blue transition-all duration-200 group-hover:w-1"
          />

          {/* Mobile: Compact Numbered Strip | Desktop: Header Number + Arrow */}
          <div className="flex min-w-0 flex-1 items-center gap-3 md:w-full md:flex-none md:items-start md:justify-between">
            <span className="shrink-0 font-display text-lg leading-none tracking-wide text-blue transition-transform duration-200 group-hover:scale-105 md:text-2xl">
              {service.number}
            </span>

            <h3 className="min-w-0 font-sans text-sm font-extrabold leading-snug text-navy transition group-hover:text-blue md:hidden">
              {service.title}
            </h3>

            <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/15 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white md:inline-flex">
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-blue md:hidden"
            aria-hidden="true"
          />

          {/* Desktop Body: Montserrat ExtraBold 19px Card Title + Description */}
          <div className="hidden md:mt-5 md:block md:space-y-2">
            <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy transition group-hover:text-blue">
              {service.title}
            </h3>
            <p className="line-clamp-3 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              {service.shortDescription}
            </p>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ y: 14 }}
      whileInView={{ y: 0 }}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.99 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: staggerDelay, ease: EASE }}
      className="min-w-0"
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative grid items-center gap-3 border-b border-navy/12 py-6 transition hover:bg-paper sm:grid-cols-12 sm:gap-4 sm:px-5 sm:py-7"
      >
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 w-0 bg-blue transition-all duration-200 group-hover:w-1"
        />

        <div className="flex items-center justify-between sm:col-span-2 sm:justify-start">
          <span className="font-display text-2xl leading-none tracking-wide text-blue transition-transform duration-200 group-hover:scale-105 sm:text-3xl">
            {service.number}
          </span>

          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white sm:hidden">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <h3 className="font-sans text-xl font-extrabold text-navy transition group-hover:translate-x-1 group-hover:text-blue sm:col-span-4 sm:text-2xl">
          {service.title}
        </h3>

        <p className="text-sm leading-relaxed text-ink-muted sm:col-span-5">
          {service.shortDescription}
        </p>

        <div className="hidden justify-end sm:col-span-1 sm:flex">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white">
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
