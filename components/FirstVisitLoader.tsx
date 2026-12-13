"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/content/site";

const STORAGE_KEY = "tcu_first_visit_seen";
const SPECTRUM = [
  "#F06522",
  "#FF0101",
  "#7DCDCB",
  "#EAD51B",
  "#EE00AE",
  "#C600EE",
] as const;

export function FirstVisitLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || sessionStorage.getItem(STORAGE_KEY)) return;

      sessionStorage.setItem(STORAGE_KEY, "1");
      const showFrame = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      const hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 1150);

      return () => {
        window.cancelAnimationFrame(showFrame);
        window.clearTimeout(hideTimer);
      };
    } catch {
      return;
    }
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="tcu-first-visit-loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 text-center"
          >
            <Image
              src={siteConfig.logoDarkPath}
              alt=""
              width={220}
              height={60}
              className="mx-auto h-12 w-auto"
              priority
            />
            <div className="mx-auto grid h-1.5 w-56 grid-cols-6 overflow-hidden rounded-full bg-paper">
              {SPECTRUM.map((color, idx) => (
                <motion.div
                  key={color}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.06 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ backgroundColor: color, transformOrigin: "0% 50%" }}
                />
              ))}
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-blue">
              {siteConfig.tagline}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
