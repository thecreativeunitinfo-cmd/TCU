"use client";

import React from "react";
import { motion } from "motion/react";

const STACK_LAYERS = [
  { color: "#F06522", width: "62%" },
  { color: "#FF0101", width: "69%" },
  { color: "#7DCDCB", width: "76%" },
  { color: "#EAD51B", width: "84%" },
  { color: "#EE00AE", width: "92%" },
  { color: "#C600EE", width: "100%" },
] as const;

interface SteppedStripesProps {
  align?: "left" | "right";
  className?: string;
  barHeightClass?: string;
}

/**
 * Iconic Brand Kit 6-layer stepped stack stripes derived from the "unit." mark:
 * orange, red, teal, yellow, magenta, purple stepping out horizontally.
 */
export function SteppedStripes({
  align = "left",
  className = "",
  barHeightClass = "h-[3px] sm:h-1",
}: SteppedStripesProps) {
  const isRight = align === "right";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex flex-col ${isRight ? "items-end" : "items-start"} ${className}`}
    >
      {STACK_LAYERS.map((layer, index) => (
        <motion.span
          key={layer.color}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.48,
            delay: index * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            width: layer.width,
            backgroundColor: layer.color,
            transformOrigin: isRight ? "100% 50%" : "0% 50%",
          }}
          className={`block ${barHeightClass}`}
        />
      ))}
    </div>
  );
}
