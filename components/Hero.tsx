import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/12 bg-[#070709]">
      {/* Subtle centered navy ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-navy/50 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto flex flex-col items-center space-y-6 sm:space-y-8">
          <div className="inline-flex max-w-full items-center gap-2.5 border border-white/15 bg-surface px-3.5 py-1.5 sm:gap-3 sm:px-4">
            <span className="inline-flex h-2 w-2 shrink-0 bg-stack-orange" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mist sm:text-[11px] sm:tracking-[0.2em]">
              {siteConfig.positioning}
            </span>
          </div>

          <h1 className="space-y-1.5">
            <span className="block font-display text-[2.6rem] leading-[0.95] uppercase tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
              {siteConfig.hero.headlineLine1}
            </span>
            <span className="block font-editorial text-[2.6rem] leading-[1.02] italic text-stack-yellow sm:text-6xl lg:text-7xl xl:text-8xl">
              {siteConfig.hero.headlineAccent}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteConfig.hero.intro}
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-stack-orange px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow sm:w-auto"
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-teal hover:text-stack-teal sm:w-auto"
            >
              {siteConfig.hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-col items-center gap-4 pt-4">
            <div className="grid h-1.5 w-40 grid-cols-5" aria-hidden="true">
              <div className="bg-stack-orange" />
              <div className="bg-stack-red" />
              <div className="bg-stack-teal" />
              <div className="bg-stack-yellow" />
              <div className="bg-stack-magenta" />
            </div>

            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mist sm:text-xs sm:tracking-[0.2em]">
              {siteConfig.hero.eyebrow}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
