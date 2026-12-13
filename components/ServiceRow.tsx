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
  const staggerDelay = Math.min(index, 6) * 0.04;

  if (variant === "card") {
    return (
      <motion.div
        initial={{ y: 18, scale: 0.985 }}
        whileInView={{ y: 0, scale: 1 }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.99 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.42, delay: staggerDelay, ease: EASE }}
      >
        <Link
          href={`/services/${service.slug}`}
          className="group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white p-5 transition-colors duration-200 hover:border-blue hover:bg-paper sm:p-6"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-0 bg-blue transition-all duration-200 group-hover:w-1"
          />

          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="font-display text-2xl leading-none tracking-wide text-blue transition-transform duration-200 group-hover:scale-105 sm:text-3xl">
                {service.number}
              </span>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-navy transition group-hover:text-blue sm:text-2xl">
                  {service.title}
                </h3>
                <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {service.shortDescription}
                </p>
              </div>
            </div>

            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white">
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

  return (
    <motion.div
      initial={{ y: 14 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: staggerDelay, ease: EASE }}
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

        <h3 className="font-display text-2xl uppercase tracking-wide text-navy transition group-hover:translate-x-1 group-hover:text-blue sm:col-span-4 sm:text-3xl">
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
