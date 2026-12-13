"use client";

import React from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Steps() {
  return (
    <div className="relative">
      {/* Mobile: Compact Horizontal Left-Bordered Step Cards */}
      <div className="flex flex-col gap-3 sm:hidden">
        {siteConfig.steps.map((step, index) => (
          <motion.div
            key={`mobile-${step.number}`}
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.04, ease: EASE }}
            className="relative flex overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white"
          >
            <span
              aria-hidden="true"
              className="w-1.5 shrink-0"
              style={{ backgroundColor: step.color }}
            />
            <div className="space-y-1 p-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-lg leading-none text-blue">
                  {step.number}
                </span>
                <span className="font-bold text-navy/30">·</span>
                <h3 className="font-sans text-base font-extrabold text-navy">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Desktop / Tablet: 5-Column Cards with Full-Width Top Accent Bars */}
      <div className="hidden grid-cols-1 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-5">
        {siteConfig.steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ y: 22, scale: 0.98 }}
            whileInView={{ y: 0, scale: 1 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.985 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
            className="group flex min-h-[224px] flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white transition-all duration-200 hover:border-blue hover:shadow-[0_14px_30px_-14px_rgba(4,102,209,0.22)]"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              className="block h-1.5 w-full"
              style={{ backgroundColor: step.color, transformOrigin: "0% 50%" }}
              aria-hidden="true"
            />

            <div className="flex flex-1 flex-col justify-between p-5 lg:p-6">
              <div className="space-y-2.5">
                <span className="block font-display text-3xl leading-none tracking-tight text-blue transition-transform duration-200 group-hover:scale-105 lg:text-4xl">
                  {step.number}
                </span>
                <h3 className="font-sans text-[19px] font-extrabold text-navy">
                  {step.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
