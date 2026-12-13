"use client";

import React from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Steps() {
  return (
    <div className="relative">
      {/* Animated desktop connector beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none mb-4 hidden overflow-hidden rounded-full bg-navy/8 lg:block"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EASE }}
          style={{ transformOrigin: "0% 50%" }}
          className="grid h-1 w-full grid-cols-6"
        >
          <div className="bg-stack-orange" />
          <div className="bg-stack-red" />
          <div className="bg-stack-teal" />
          <div className="bg-stack-yellow" />
          <div className="bg-stack-magenta" />
          <div className="bg-stack-purple" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {siteConfig.steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ y: 22, scale: 0.98 }}
            whileInView={{ y: 0, scale: 1 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: EASE }}
            className="group flex min-h-[220px] flex-col justify-between rounded-[14px] border-[1.5px] border-navy/15 bg-white p-6 transition-colors hover:border-blue"
          >
            <div className="space-y-3">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                className="block h-1.5 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                style={{ backgroundColor: step.color, transformOrigin: "0% 50%" }}
                aria-hidden="true"
              />
              <div className="flex items-start justify-between">
                <span className="font-display text-4xl leading-none tracking-tight text-blue transition-transform duration-200 group-hover:scale-105">
                  {step.number}
                </span>
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{
                    duration: 2.6,
                    delay: index * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: step.color }}
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-navy">
                {step.title}
              </h3>
            </div>

            <p className="mt-5 border-t border-navy/10 pt-4 text-sm leading-relaxed text-ink-muted">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
