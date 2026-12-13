"use client";

import React from "react";
import { motion } from "motion/react";

const SPECTRUM = [
  "#F06522",
  "#FF0101",
  "#7DCDCB",
  "#EAD51B",
  "#EE00AE",
  "#C600EE",
] as const;

/**
 * Subtle architectural motion lines & registration marks for light Hero canvas.
 */
export function HeroMotionDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ x: "-30%" }}
        animate={{ x: "130%" }}
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 left-0 grid h-[2px] w-72 grid-cols-6 opacity-80"
      >
        {SPECTRUM.map((color) => (
          <span key={`top-${color}`} style={{ backgroundColor: color }} />
        ))}
      </motion.div>

      <motion.span
        initial={{ scale: 0.9, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-5 left-5 hidden h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-navy/20 sm:block"
      />
      <motion.span
        initial={{ scale: 0.9, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-5 right-5 hidden h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-navy/20 sm:block"
      />
    </div>
  );
}
