"use client";

import React from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";

export function Steps() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {siteConfig.steps.map((step, index) => (
        <motion.div
          key={step.number}
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          whileHover={{ y: -4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[220px] flex-col justify-between rounded-[14px] border border-white/14 bg-surface p-6 transition-colors hover:border-lime/45"
        >
          <div className="space-y-3">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block h-1.5 w-10 rounded-full"
              style={{ backgroundColor: step.color, transformOrigin: "0% 50%" }}
              aria-hidden="true"
            />
            <div className="flex items-start justify-between">
              <span
                className="font-display text-4xl leading-none tracking-tight"
                style={{ color: step.color }}
              >
                {step.number}
              </span>
              <span
                className="mt-1 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: step.color }}
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
              {step.title}
            </h3>
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-ink-muted">
            {step.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
