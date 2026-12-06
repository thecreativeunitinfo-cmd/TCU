import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/12 bg-[#070709]">
      {/* Subtle navy glow corner echo from official TCU mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-navy/45 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-6 sm:space-y-7 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 border border-white/15 bg-surface px-3 py-1.5 sm:gap-3 sm:px-3.5">
              <span className="inline-flex h-2 w-2 shrink-0 bg-stack-orange" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mist sm:text-[11px] sm:tracking-[0.2em]">
                {siteConfig.positioning}
              </span>
            </div>

            <h1 className="space-y-1">
              <span className="block font-display text-[2.5rem] leading-[0.96] uppercase tracking-tight text-ink sm:text-6xl lg:text-7xl">
                {siteConfig.hero.headlineLine1}
              </span>
              <span className="block font-editorial text-[2.5rem] leading-[1.04] italic text-stack-yellow sm:text-6xl lg:text-7xl">
                {siteConfig.hero.headlineAccent}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {siteConfig.hero.intro}
            </p>

            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist sm:text-xs sm:tracking-[0.18em]">
              {siteConfig.hero.eyebrow}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-stack-orange px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow sm:w-auto"
              >
                {siteConfig.hero.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href={siteConfig.hero.secondaryCta.href}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-teal hover:text-stack-teal sm:w-auto"
              >
                {siteConfig.hero.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Six-image editorial montage — AI imagery explicitly labelled */}
          <div className="min-w-0 pb-2 sm:pb-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-2">
              {siteConfig.hero.montage.map((tile, index) => (
                <figure
                  key={tile.id}
                  className={`group relative overflow-hidden border border-white/15 bg-surface ${
                    index % 2 === 1 ? "sm:translate-y-3 lg:translate-y-4" : ""
                  }`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={tile.src}
                      alt={tile.alt}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 220px"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-1.5 border-t border-white/10 bg-[#070709]/95 px-2 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-mist sm:px-2.5 sm:text-[10px] sm:tracking-[0.14em]">
                    <span className="truncate">{tile.caption}</span>
                    <span
                      className="h-2 w-2 shrink-0"
                      style={{ backgroundColor: tile.accentColor }}
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
