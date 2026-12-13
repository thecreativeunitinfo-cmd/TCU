"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { DivisionItem } from "@/content/divisions";

interface DivisionCardProps {
  division: DivisionItem;
  compact?: boolean;
}

export function DivisionCard({ division, compact = false }: DivisionCardProps) {
  return (
    <motion.article
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between rounded-[14px] border-[1.5px] border-navy/15 bg-white p-6 transition-colors hover:border-blue sm:p-7"
    >
      <div className="space-y-4">
        <span
          className="block h-1.5 w-12 rounded-full"
          style={{ backgroundColor: division.accentColor }}
          aria-hidden="true"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
            {division.platform}
          </span>
          <span className="max-w-full break-all rounded-full bg-navy px-3 py-1 font-mono text-[11px] font-bold text-lime sm:text-xs">
            {division.handle}
          </span>
        </div>

        <div>
          <h3 className="font-display text-3xl uppercase tracking-wide text-navy">
            {division.name}
          </h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-blue">
            {division.tagline}
          </p>
        </div>

        {!compact ? (
          <>
            <p className="text-sm leading-relaxed text-ink-muted">
              {division.description}
            </p>

            <ul className="space-y-1.5 border-t border-navy/10 pt-3 text-xs text-charcoal">
              {division.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: division.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
        {division.internalHref ? (
          <Link
            href={division.internalHref}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue sm:w-auto"
          >
            Explore division &amp; showreel
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : null}

        {!compact || !division.internalHref ? (
          <a
            href={division.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            Visit {division.platform}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}
