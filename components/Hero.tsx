"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { HeroMotionDecor } from "@/components/HeroMotionDecor";
import { SteppedStripes } from "@/components/SteppedStripes";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="tcu-studio-glow relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-white/12 bg-navy sm:min-h-[calc(100svh-4.5rem)]">
      <HeroMotionDecor />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center space-y-5 sm:space-y-7">
          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-lime/35 bg-lime/10 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime">
              {siteConfig.hero.badge}
            </span>
          </motion.div>

          <h1 className="space-y-1.5">
            <motion.span
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="block font-display text-[2.45rem] leading-[0.94] uppercase tracking-wide text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {siteConfig.hero.headlineLine1}
            </motion.span>
            <motion.span
              initial={{ y: 26 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="block font-display text-[2.45rem] leading-[0.96] uppercase tracking-wide text-lime sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {siteConfig.hero.headlineAccent}
            </motion.span>
          </h1>

          <motion.p
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-lg"
          >
            {siteConfig.hero.intro}
          </motion.p>

          <motion.p
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-mist"
          >
            {siteConfig.positioning}
          </motion.p>

          <motion.div
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <Link
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-lime px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-navy transition hover:scale-[1.02] hover:bg-white active:scale-[0.99] sm:w-auto"
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-surface/60 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:scale-[1.02] hover:border-lime hover:text-lime active:scale-[0.99] sm:w-auto"
            >
              {siteConfig.hero.secondaryCta.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Brand Kit stepped stripe fold */}
      <div className="relative">
        <SteppedStripes align="left" className="w-72 sm:w-[440px]" />

        <div className="border-t border-white/12 bg-navy-deep">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mist sm:text-xs sm:tracking-[0.2em]">
              {siteConfig.hero.eyebrow}
            </p>

            <a
              href="#agency-showreel"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-lime transition hover:text-white"
            >
              <span>Watch Showreel</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
