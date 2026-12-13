import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/content/services";

interface ServiceRowProps {
  service: ServiceItem;
  variant?: "row" | "card";
}

export function ServiceRow({ service, variant = "row" }: ServiceRowProps) {
  if (variant === "card") {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-[14px] border border-white/14 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-lime/55 hover:bg-surface-elevated sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="font-display text-2xl leading-none tracking-wide text-lime sm:text-3xl">
              {service.number}
            </span>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-ink transition group-hover:text-lime sm:text-2xl">
                {service.title}
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                {service.shortDescription}
              </p>
            </div>
          </div>

          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-mist transition group-hover:border-lime group-hover:bg-lime group-hover:text-navy">
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative grid items-center gap-3 border-b border-white/12 py-6 transition hover:bg-surface/90 sm:grid-cols-12 sm:gap-4 sm:px-5 sm:py-7"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-0 bg-lime transition-all duration-200 group-hover:w-1"
      />

      <div className="flex items-center justify-between sm:col-span-2 sm:justify-start">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl leading-none tracking-wide text-lime">
            {service.number}
          </span>
        </div>

        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ink transition group-hover:border-lime group-hover:bg-lime group-hover:text-navy sm:hidden">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <h3 className="font-display text-2xl uppercase tracking-wide text-ink transition group-hover:translate-x-1 group-hover:text-lime sm:col-span-4 sm:text-3xl">
        {service.title}
      </h3>

      <p className="text-sm leading-relaxed text-ink-muted sm:col-span-5">
        {service.shortDescription}
      </p>

      <div className="hidden justify-end sm:col-span-1 sm:flex">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ink transition group-hover:border-lime group-hover:bg-lime group-hover:text-navy">
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
