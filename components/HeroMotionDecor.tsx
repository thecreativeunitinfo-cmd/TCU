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

function FullWidthSpectrumHalf({ prefix }: { prefix: string }) {
  return (
    <div className="grid h-full w-1/2 shrink-0 grid-cols-6">
      {SPECTRUM.map((color) => (
        <span key={`${prefix}-${color}`} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

/**
 * Architectural motion lines, viewfinder registration marks, and ambient orbit accents
 * tailored to the bright Swiss-editorial light Hero canvas.
 */
export function HeroMotionDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top full-bleed continuous 6-colour spectrum marquee */}
      <div className="absolute top-0 right-0 left-0 h-[3px] overflow-hidden opacity-90">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex h-full w-[200%]"
        >
          <FullWidthSpectrumHalf prefix="top-a" />
          <FullWidthSpectrumHalf prefix="top-b" />
        </motion.div>
      </div>

      {/* Bottom full-bleed reverse 6-colour spectrum marquee */}
      <div className="absolute right-0 bottom-0 left-0 h-[3px] overflow-hidden opacity-85">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex h-full w-[200%]"
        >
          <FullWidthSpectrumHalf prefix="bot-a" />
          <FullWidthSpectrumHalf prefix="bot-b" />
        </motion.div>
      </div>

      {/* Subtle architectural viewfinder orbit ring on wide screens */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute -top-24 -right-24 hidden h-80 w-80 rounded-full border border-dashed border-navy/10 lg:block"
      />

      {/* Precision L-corner viewfinder registration marks */}
      <motion.span
        initial={{ scale: 0.88, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-5 left-5 hidden h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-navy/20 sm:block"
      />
      <motion.span
        initial={{ scale: 0.88, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-5 right-5 hidden h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-navy/20 sm:block"
      />
    </div>
  );
}
