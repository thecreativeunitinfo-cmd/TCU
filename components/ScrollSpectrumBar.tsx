"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

/**
 * Six-colour TCU logo-stack bar pinned along the bottom edge of the sticky
 * navigation bar, with an active scroll-progress sweep across the band.
 */
export function ScrollSpectrumBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none relative w-full">
      <div className="grid h-[3px] w-full grid-cols-6">
        <div className="bg-stack-orange" />
        <div className="bg-stack-red" />
        <div className="bg-stack-teal" />
        <div className="bg-stack-yellow" />
        <div className="bg-stack-magenta" />
        <div className="bg-stack-purple" />
      </div>
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-navy/85"
      />
    </div>
  );
}
