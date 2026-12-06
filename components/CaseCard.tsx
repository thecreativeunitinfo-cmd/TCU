import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";

interface CaseCardProps {
  item: CaseStudy;
}

export function CaseCard({ item }: CaseCardProps) {
  return (
    <article className="group flex flex-col justify-between border border-white/15 bg-surface transition hover:border-white/35">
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
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-[0.16em] text-mist">
              {item.sector}
            </span>
            <span className="font-mono text-ink-muted">{item.instagramHandle}</span>
          </div>

          <Link href={`/work/${item.slug}`} className="block">
            <h3 className="font-display text-2xl uppercase tracking-wide text-ink transition group-hover:text-stack-yellow sm:text-3xl">
              {item.brandName}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-ink-muted">{item.headline}</p>
        </div>
      </div>

      <div className="space-y-4 border-t border-white/10 p-5 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.servicesDelivered.map((serviceSlug) => {
            const service = getServiceBySlug(serviceSlug);
            return (
              <span
                key={serviceSlug}
                className="border border-white/14 bg-bg px-2.5 py-1 text-[11px] font-medium text-mist"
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
    </article>
  );
}
