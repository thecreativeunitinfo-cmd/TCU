import React from "react";
import Link from "next/link";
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

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-4xl space-y-6 sm:space-y-8">
          <div className="inline-flex max-w-full items-center gap-2.5 border border-white/15 bg-surface px-3 py-1.5 sm:gap-3 sm:px-3.5">
            <span className="inline-flex h-2 w-2 shrink-0 bg-stack-orange" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mist sm:text-[11px] sm:tracking-[0.2em]">
              {siteConfig.positioning}
            </span>
          </div>

          <h1 className="space-y-1">
            <span className="block font-display text-[2.65rem] leading-[0.95] uppercase tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
              {siteConfig.hero.headlineLine1}
            </span>
            <span className="block font-editorial text-[2.65rem] leading-[1.02] italic text-stack-yellow sm:text-6xl lg:text-7xl xl:text-8xl">
              {siteConfig.hero.headlineAccent}
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteConfig.hero.intro}
          </p>

          <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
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

            <div className="grid h-1.5 w-36 grid-cols-5" aria-hidden="true">
              <div className="bg-stack-orange" />
              <div className="bg-stack-red" />
              <div className="bg-stack-teal" />
              <div className="bg-stack-yellow" />
              <div className="bg-stack-magenta" />
            </div>
          </div>

          <p className="border-t border-white/10 pt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-mist sm:text-xs sm:tracking-[0.18em]">
            {siteConfig.hero.eyebrow}
          </p>
        </div>
      </div>
    </section>
  );
}
