"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { services, type ServiceItem } from "@/content/services";

interface CategoryDef {
  id: string;
  label: string;
  numbers: string[];
}

const SERVICE_CATEGORIES: CategoryDef[] = [
  {
    id: "all",
    label: "All Capabilities",
    numbers: services.map((s) => s.number),
  },
  {
    id: "strategy-growth",
    label: "Strategy & Growth",
    numbers: ["01", "02", "03", "04"],
  },
  {
    id: "production-ai",
    label: "Production & AI",
    numbers: ["05", "06", "07", "11"],
  },
  {
    id: "design-web",
    label: "Design & Web",
    numbers: ["08", "09", "10"],
  },
  {
    id: "events-creators",
    label: "Creators & Events",
    numbers: ["12", "13"],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function ServiceScopeCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  return (
    <motion.article
      layout
      initial={{ y: 18, scale: 0.99 }}
      whileInView={{ y: 0, scale: 1 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index, 6) * 0.035,
        ease: EASE,
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition-all duration-200 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.28)]"
    >
      <div>
        <span
          aria-hidden="true"
          className="block h-1.5 w-full"
          style={{ backgroundColor: service.accentColor }}
        />

        <div className="space-y-4 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="font-display text-3xl leading-none tracking-wide text-blue">
              {service.number}
            </span>
            <Link
              href={`/services/${service.slug}`}
              aria-label={`View full scope for ${service.title}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy/18 text-navy transition group-hover:border-blue group-hover:bg-blue group-hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-2">
            <h2 className="font-sans text-[21px] font-extrabold leading-snug text-navy transition group-hover:text-blue">
              <Link href={`/services/${service.slug}`}>{service.title}</Link>
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {service.summary}
            </p>
          </div>

          <div className="space-y-2 border-t border-navy/10 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue">
              Key Deliverables
            </p>
            <ul className="space-y-1.5 text-xs text-navy">
              {service.subServices.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t border-navy/10 bg-paper/75 px-6 py-4 sm:px-7">
        <p className="text-xs leading-relaxed text-ink-muted">
          <strong className="font-bold text-navy">Best fit:</strong>{" "}
          {service.idealFor}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue"
          >
            Full scope &amp; process
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/20 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
          >
            Enquire
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesExplorer() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleServices = useMemo(() => {
    const category = SERVICE_CATEGORIES.find((c) => c.id === activeCategory);
    if (!category || category.id === "all") return services;
    return services.filter((s) => category.numbers.includes(s.number));
  }, [activeCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-4 sm:p-5">
        <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                  active
                    ? "border-navy text-white"
                    : "border-navy/18 bg-white text-navy hover:border-blue hover:text-blue"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="services-cat-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-navy"
                  />
                ) : null}
                <span className="relative z-10">
                  {cat.label} ({cat.numbers.length})
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs font-semibold text-blue">
          Showing {visibleServices.length} of {services.length} services
        </span>
      </div>

      {/* Expanded Capabilities Grid */}
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((service, idx) => (
          <ServiceScopeCard key={service.slug} service={service} index={idx} />
        ))}
      </motion.div>
    </div>
  );
}
