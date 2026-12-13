"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

const BRAND_RIBBON_COLORS = [
  "#F06522",
  "#FF0101",
  "#7DCDCB",
  "#EAD51B",
  "#EE00AE",
  "#C600EE",
] as const;

/**
 * Animated six-colour TCU brand ribbon scroll-progress indicator
 * pinned along the bottom edge of the sticky navigation bar.
 */
export function ScrollSpectrumBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[3px] w-full overflow-hidden bg-navy/8"
    >
      {/* Subtle 25% brand ribbon guide track */}
      <div className="grid h-full w-full grid-cols-6 opacity-25">
        {BRAND_RIBBON_COLORS.map((color) => (
          <div key={`track-${color}`} style={{ backgroundColor: color }} />
        ))}
      </div>

      {/* Live 6-colour brand ribbon progress bar driven by scroll */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="absolute inset-0 grid h-full w-full grid-cols-6"
      >
        {BRAND_RIBBON_COLORS.map((color) => (
          <div key={`bar-${color}`} style={{ backgroundColor: color }} />
        ))}
      </motion.div>
    </div>
  );
}
