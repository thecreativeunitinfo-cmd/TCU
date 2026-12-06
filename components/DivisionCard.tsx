import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DivisionItem } from "@/content/divisions";

interface DivisionCardProps {
  division: DivisionItem;
  compact?: boolean;
}

export function DivisionCard({ division, compact = false }: DivisionCardProps) {
  return (
    <article
      className="flex flex-col justify-between border border-white/15 bg-surface p-6 transition hover:border-white/35"
      style={{ borderLeftWidth: "4px", borderLeftColor: division.accentColor }}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mist">
            {division.platform}
          </span>
          <span
            className="px-2 py-0.5 font-mono text-xs font-semibold text-black"
            style={{ backgroundColor: division.accentColor }}
          >
            {division.handle}
          </span>
        </div>

        <div>
          <h3 className="font-display text-3xl uppercase tracking-wide text-ink">
            {division.name}
          </h3>
          <p className="mt-1 font-editorial text-lg italic text-stack-yellow">
            {division.tagline}
          </p>
        </div>

        {!compact ? (
          <>
            <p className="text-sm leading-relaxed text-ink-muted">
              {division.description}
            </p>

            <ul className="space-y-1.5 border-t border-white/10 pt-3 text-xs text-mist">
              {division.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0"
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
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-stack-teal sm:w-auto"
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
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-stack-yellow hover:text-stack-yellow sm:w-auto"
          >
            Visit {division.platform}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
