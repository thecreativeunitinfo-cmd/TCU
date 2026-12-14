"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { DivisionItem } from "@/content/divisions";

interface DivisionCardProps {
  division: DivisionItem;
  compact?: boolean;
  index?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function DivisionCard({
  division,
  compact = false,
  index = 0,
}: DivisionCardProps) {
  if (compact) {
    return (
      <motion.article
        initial={{ y: 20, scale: 0.985 }}
        whileInView={{ y: 0, scale: 1 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.985 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
        className="group flex flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition-all duration-200 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.28)]"
      >
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-navy/12 bg-paper">
            <Image
              src={division.coverImage}
              alt={division.coverAlt}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            />
            {division.coverBadge ? (
              <span className="absolute right-3 bottom-3 rounded-full bg-navy/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-lime">
                {division.coverBadge}
              </span>
            ) : null}
          </div>

          <span
            aria-hidden="true"
            className="block h-1 w-full"
            style={{ backgroundColor: division.accentColor }}
          />

          <div className="space-y-1.5 p-5 pb-3">
            <p className="font-mono text-[11px] font-bold text-blue">
              {division.handle}
            </p>
            <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy transition-colors group-hover:text-blue">
              {division.name}
            </h3>
            <p className="text-xs leading-relaxed text-ink-muted">
              {division.tagline}
            </p>
          </div>
        </div>

        <div className="p-5 pt-2">
          {division.internalHref ? (
            <Link
              href={division.internalHref}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
            >
              Explore division &amp; film
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : (
            <a
              href={division.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
            >
              Visit {division.platform}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ y: 20, scale: 0.985 }}
      whileInView={{ y: 0, scale: 1 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
      className="group flex flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition-all duration-200 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.28)]"
    >
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-navy/12 bg-paper">
          <Image
            src={division.coverImage}
            alt={division.coverAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
          />
          {division.coverBadge ? (
            <span className="absolute right-3 bottom-3 rounded-full bg-navy/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-lime">
              {division.coverBadge}
            </span>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className="block h-1.5 w-full"
          style={{ backgroundColor: division.accentColor }}
        />

        <div className="space-y-4 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
              {division.platform}
            </span>
            <span className="max-w-full break-all rounded-full bg-navy px-3 py-1 font-mono text-[11px] font-bold text-lime sm:text-xs">
              {division.handle}
            </span>
          </div>

          <div>
            <h3 className="font-sans text-2xl font-extrabold text-navy transition-colors group-hover:text-blue">
              {division.name}
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-blue">
              {division.tagline}
            </p>
          </div>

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
        </div>
      </div>

      <div className="flex flex-col gap-3 px-6 pb-6 sm:flex-row sm:flex-wrap sm:items-center sm:px-7 sm:pb-7">
        {division.internalHref ? (
          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto"
          >
            <Link
              href={division.internalHref}
              className="group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue sm:w-auto"
            >
              Explore division &amp; showreel
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </motion.div>
        ) : null}

        <motion.div
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="w-full sm:w-auto"
        >
          <a
            href={division.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            Visit {division.platform}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </motion.article>
  );
}
