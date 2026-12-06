"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";

const STORAGE_KEY = "tcu_first_visit_seen";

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

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] px-6 transition-opacity duration-300"
    >
      <div className="space-y-5 text-center">
        <Image
          src={siteConfig.logoPath}
          alt=""
          width={220}
          height={60}
          className="mx-auto h-12 w-auto"
          priority
        />
        <div className="mx-auto grid h-1.5 w-48 grid-cols-5">
          <div className="bg-stack-orange" />
          <div className="bg-stack-red" />
          <div className="bg-stack-teal" />
          <div className="bg-stack-yellow" />
          <div className="bg-stack-magenta" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist">
          {siteConfig.positioning}
        </p>
      </div>
    </div>
  );
}
