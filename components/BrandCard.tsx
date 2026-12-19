import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BrandItem } from "@/content/brands";
import { getServiceBySlug } from "@/content/services";

interface BrandCardProps {
  brand: BrandItem;
  accentColor?: string;
}

/**
 * Text-only brand card used across /work, /clients, and /services/[slug]
 * (no client logos are displayed per TCU brand rules).
 */
export function BrandCard({ brand, accentColor }: BrandCardProps) {
  const isActive = brand.status === "active";

  return (
    <article className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition duration-200 hover:-translate-y-1 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.25)] active:translate-y-0 active:scale-[0.985]">
      <div>
        {accentColor ? (
          <span
            aria-hidden="true"
            className="block h-1 w-full"
            style={{ backgroundColor: accentColor }}
          />
        ) : null}

        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
                {brand.sector}
              </p>
              <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy">
                {brand.name}
              </h3>
            </div>

            <span
              className={
                isActive
                  ? "shrink-0 rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-lime"
                  : "shrink-0 rounded-full border border-navy/15 bg-paper px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted"
              }
            >
              {isActive ? "Active" : "Earlier"}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">{brand.note}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {brand.servicesDelivered.map((svcSlug) => {
              const svc = getServiceBySlug(svcSlug);
              return (
                <span
                  key={svcSlug}
                  className="rounded-full border border-navy/12 bg-paper px-2.5 py-0.5 text-[11px] font-semibold text-navy"
                >
                  {svc ? svc.title : svcSlug}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 bg-paper/65 px-5 py-3 text-xs">
        {brand.instagramUrl ? (
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 break-all font-mono font-bold text-navy transition hover:text-blue"
          >
            {brand.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-ink-muted">
            Direct studio collaboration
          </span>
        )}

        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy"
        >
          Enquire
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
