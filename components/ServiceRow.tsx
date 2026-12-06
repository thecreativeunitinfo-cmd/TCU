import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/content/services";

interface ServiceRowProps {
  service: ServiceItem;
}

export function ServiceRow({ service }: ServiceRowProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative grid items-center gap-3 border-b border-white/12 py-6 transition hover:bg-surface/80 sm:grid-cols-12 sm:gap-4 sm:px-5 sm:py-7"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-0 transition-all duration-200 group-hover:w-1"
        style={{ backgroundColor: service.accentColor }}
      />

      <div className="flex items-center justify-between sm:col-span-2 sm:justify-start">
        <div className="flex items-center gap-3">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform group-hover:scale-125"
            style={{ backgroundColor: service.accentColor }}
            aria-hidden="true"
          />
          <span className="font-mono text-xs font-semibold tracking-widest text-mist">
            {service.number}
          </span>
        </div>

        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ink transition group-hover:border-stack-orange group-hover:bg-stack-orange group-hover:text-black sm:hidden">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <h3 className="font-display text-2xl uppercase tracking-wide text-ink transition group-hover:translate-x-1 group-hover:text-stack-yellow sm:col-span-4 sm:text-3xl">
        {service.title}
      </h3>

      <p className="text-sm leading-relaxed text-ink-muted sm:col-span-5">
        {service.shortDescription}
      </p>

      <div className="hidden justify-end sm:col-span-1 sm:flex">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ink transition group-hover:border-stack-orange group-hover:bg-stack-orange group-hover:text-black">
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
