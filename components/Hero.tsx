"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { HeroMotionDecor } from "@/components/HeroMotionDecor";
import { SteppedStripes } from "@/components/SteppedStripes";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      className="tcu-light-grid relative flex flex-col justify-between overflow-hidden border-b border-navy/12 bg-white"
    >
      <HeroMotionDecor />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-blue/25 bg-paper px-4 py-1.5"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-2 rounded-full bg-blue"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue">
                {siteConfig.hero.badge}
              </span>
            </motion.div>

            <h1 className="space-y-1">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="block font-display text-5xl leading-[0.94] uppercase tracking-wide text-navy sm:text-6xl lg:text-7xl xl:text-[5rem]"
                >
                  {siteConfig.hero.headlineLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                  className="block font-display text-5xl leading-[0.94] uppercase tracking-wide text-blue sm:text-6xl lg:text-7xl xl:text-[5rem]"
                >
                  {siteConfig.hero.headlineAccent}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {siteConfig.hero.intro}
            </motion.p>

            <motion.p
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal"
            >
              {siteConfig.positioning}
            </motion.p>

            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href={siteConfig.hero.primaryCta.href}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
                >
                  {siteConfig.hero.primaryCta.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href={siteConfig.hero.secondaryCta.href}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
                >
                  {siteConfig.hero.secondaryCta.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Sunlit Studio Frame with Scroll Parallax & Offset Layers */}
          <motion.div
            style={{ y: frameY }}
            initial={{ y: 20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="tcu-offset-blue relative overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-paper">
              <motion.div
                style={{ scale: imageScale }}
                className="relative aspect-[4/3] w-full overflow-hidden"
              >
                <Image
                  src={siteConfig.hero.heroImageSrc}
                  alt={siteConfig.hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </motion.div>

              <div className="relative flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-navy bg-navy px-4 py-3 text-white sm:px-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-lime sm:text-[11px]">
                  {siteConfig.hero.heroImageCaption}
                </span>
                <span className="font-mono text-[10px] text-white/80 sm:text-[11px]">
                  {siteConfig.contact.officeCity}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Brand Kit Stepped Stripes & Cities Fold */}
      <div className="relative">
        <SteppedStripes align="left" className="w-72 sm:w-[460px]" />

        <div className="border-t border-navy/12 bg-paper">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal sm:text-xs sm:tracking-[0.2em]">
              {siteConfig.hero.eyebrow}
            </p>

            <a
              href="#agency-showreel"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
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
