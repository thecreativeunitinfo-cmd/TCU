"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

/**
 * Precision 2px five-colour TCU spectrum scroll progress indicator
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
      className="pointer-events-none h-[2px] w-full overflow-hidden bg-white/8"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="grid h-full w-full grid-cols-5"
      >
        <div className="bg-stack-orange" />
        <div className="bg-stack-red" />
        <div className="bg-stack-teal" />
        <div className="bg-stack-yellow" />
        <div className="bg-stack-magenta" />
      </motion.div>
    </div>
  );
}
