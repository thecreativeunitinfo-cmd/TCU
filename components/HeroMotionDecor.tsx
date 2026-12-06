"use client";

import React from "react";
import { motion } from "motion/react";

const SPECTRUM = ["#F06522", "#FF0000", "#7DCDCB", "#EAD51B", "#C600EE"] as const;

/**
 * Pure architectural motion graphics for the Hero:
 * - Animated L-corner viewfinder registration marks
 * - Kinetic horizontal 5-colour spectrum tracks gliding subtly across top & bottom hairlines
 */
export function HeroMotionDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top kinetic spectrum pulse line */}
      <motion.div
        initial={{ x: "-30%" }}
        animate={{ x: "130%" }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 left-0 grid h-[2px] w-72 grid-cols-5 opacity-85"
      >
        {SPECTRUM.map((color) => (
          <span key={`top-${color}`} style={{ backgroundColor: color }} />
        ))}
      </motion.div>

      {/* Bottom reverse kinetic spectrum pulse line (desktop/tablet aligned above single-row footer bar) */}
      <motion.div
        initial={{ x: "130%" }}
        animate={{ x: "-30%" }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[50px] left-0 hidden h-[2px] w-64 grid-cols-5 opacity-75 sm:grid"
      >
        {SPECTRUM.map((color) => (
          <span key={`bot-${color}`} style={{ backgroundColor: color }} />
        ))}
      </motion.div>

      {/* Crisp viewfinder registration corner marks */}
      <motion.span
        initial={{ scale: 0.85, opacity: 0.3 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-6 left-6 hidden h-5 w-5 border-t border-l border-white/30 sm:block"
      />
      <motion.span
        initial={{ scale: 0.85, opacity: 0.3 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-6 right-6 hidden h-5 w-5 border-t border-r border-white/30 sm:block"
      />
      <motion.span
        initial={{ scale: 0.85, opacity: 0.3 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-20 left-6 hidden h-5 w-5 border-b border-l border-white/30 sm:block"
      />
      <motion.span
        initial={{ scale: 0.85, opacity: 0.3 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-6 bottom-20 hidden h-5 w-5 border-r border-b border-white/30 sm:block"
      />
    </div>
  );
}
