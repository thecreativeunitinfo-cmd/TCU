"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";

const SPECTRUM = [
  "#F06522",
  "#FF0101",
  "#7DCDCB",
  "#EAD51B",
  "#EE00AE",
  "#C600EE",
] as const;

const TOTAL_INTRO_MS = 720;
const EXIT_DURATION_MS = 260;

export function FirstVisitLoader() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("tcu-loading")) {
      const clearTimer = window.setTimeout(() => setDone(true), 0);
      return () => window.clearTimeout(clearTimer);
    }

    const elapsed = typeof performance !== "undefined" ? performance.now() : 0;
    const holdRemaining = Math.max(0, TOTAL_INTRO_MS - elapsed);

    let unmountTimer = 0;
    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
      unmountTimer = window.setTimeout(() => {
        root.classList.remove("tcu-loading");
        setDone(true);
      }, EXIT_DURATION_MS);
    }, holdRemaining);

    return () => {
      window.clearTimeout(leaveTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`tcu-preloader pointer-events-none fixed inset-0 z-50 flex-col items-center justify-center bg-white px-6 ${
        leaving ? "tcu-preloader-leaving" : ""
      }`}
    >
      <div className="tcu-preloader-card space-y-5 text-center">
        <Image
          src={siteConfig.logoDarkPath}
          alt=""
          width={220}
          height={60}
          className="mx-auto h-12 w-auto"
        />
        <div className="mx-auto grid h-1.5 w-56 grid-cols-6 overflow-hidden rounded-full bg-paper">
          {SPECTRUM.map((color, idx) => (
            <div
              key={color}
              className="tcu-preloader-bar"
              style={{
                backgroundColor: color,
                animationDelay: `${40 + idx * 45}ms`,
              }}
            />
          ))}
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-blue">
          {siteConfig.tagline}
        </p>
      </div>
    </div>
  );
}
