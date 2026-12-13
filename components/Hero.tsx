"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/content/site";
import { HeroMotionDecor } from "@/components/HeroMotionDecor";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      className="tcu-light-grid relative overflow-hidden border-b border-navy/12 bg-white"
    >
      <HeroMotionDecor />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-7">
            <motion.p
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-xs font-bold uppercase tracking-[0.2em] text-blue"
            >
              {siteConfig.hero.badge}
            </motion.p>

            <h1 className="space-y-0.5">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="block font-display text-5xl uppercase leading-[0.95] tracking-wide text-navy sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
                >
                  {siteConfig.hero.headlineLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                  className="block font-display text-5xl uppercase leading-[0.95] tracking-wide text-navy sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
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
              className="text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal sm:text-xs"
            >
              {siteConfig.positioning}
            </motion.p>

            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href={siteConfig.hero.primaryCta.href}
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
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
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
                >
                  {siteConfig.hero.secondaryCta.label}
                </Link>
              </motion.div>

              <a
                href="#agency-showreel"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 px-2 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-blue transition hover:text-navy sm:justify-start"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Watch showreel</span>
              </a>
            </motion.div>

            <div className="border-t border-navy/12 pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-charcoal/85 sm:text-xs sm:tracking-[0.18em]">
                {siteConfig.hero.eyebrow}
              </p>
            </div>
          </div>

          {/* Right Vertical Portrait Studio Frame with Magenta Offset Shadow */}
          <motion.div
            style={{ y: frameY }}
            initial={{ y: 20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="tcu-offset-magenta relative overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-paper">
              <motion.div
                style={{ scale: imageScale }}
                className="relative aspect-[4/5] w-full overflow-hidden"
              >
                <Image
                  src={siteConfig.hero.heroImageSrc}
                  alt={siteConfig.hero.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
