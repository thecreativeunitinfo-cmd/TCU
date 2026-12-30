"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { FirstVisitLoader } from "@/components/FirstVisitLoader";

const SCROLL_STORAGE_PREFIX = "tcu_scroll:";

const WhatsAppFab = dynamic(
  () => import("@/components/WhatsAppFab").then((m) => m.WhatsAppFab),
  { ssr: false }
);

const AnalyticsScripts = dynamic(
  () => import("@/components/AnalyticsScripts").then((m) => m.AnalyticsScripts),
  { ssr: false }
);

function getScrollKey(pathname: string): string {
  const search = typeof window !== "undefined" ? window.location.search : "";
  return `${SCROLL_STORAGE_PREFIX}${pathname}${search}`;
}

function isReloadNavigation(): boolean {
  try {
    const entries = performance.getEntriesByType(
      "navigation"
    ) as PerformanceNavigationTiming[];
    return entries[0]?.type === "reload";
  } catch {
    return false;
  }
}

function readSavedScroll(key: string): number | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeSavedScroll(key: string, y: number): void {
  try {
    sessionStorage.setItem(key, String(Math.round(y)));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

function RouteScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const restoringRef = useRef(false);

  useEffect(() => {
    const key = getScrollKey(pathname);
    const isInitialMount = prevPathnameRef.current === null;
    const routeChanged =
      prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    let cancelRestore = () => {};

    if (isInitialMount && isReloadNavigation()) {
      const savedY = readSavedScroll(key);
      if (savedY !== null && savedY > 0) {
        restoringRef.current = true;

        const applySavedScroll = () => {
          window.scrollTo({ top: savedY, left: 0, behavior: "auto" });
        };

        applySavedScroll();
        const rafId = window.requestAnimationFrame(applySavedScroll);

        // Re-apply briefly while dynamic sections hydrate, stopping immediately on user input.
        const observer = new ResizeObserver(() => {
          if (Math.abs(window.scrollY - savedY) > 4) {
            applySavedScroll();
          }
        });
        observer.observe(document.body);

        const stopRestore = () => {
          restoringRef.current = false;
          window.cancelAnimationFrame(rafId);
          observer.disconnect();
          window.clearTimeout(stopTimer);
          window.removeEventListener("wheel", stopRestore);
          window.removeEventListener("touchstart", stopRestore);
          window.removeEventListener("pointerdown", stopRestore);
          window.removeEventListener("keydown", stopRestore);
        };

        const stopTimer = window.setTimeout(stopRestore, 900);
        window.addEventListener("wheel", stopRestore, { passive: true });
        window.addEventListener("touchstart", stopRestore, { passive: true });
        window.addEventListener("pointerdown", stopRestore, { passive: true });
        window.addEventListener("keydown", stopRestore, { passive: true });

        cancelRestore = stopRestore;
      }
    } else if (routeChanged && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      writeSavedScroll(key, 0);
    }

    let scrollRaf = 0;
    const persistCurrentScroll = () => {
      if (restoringRef.current) return;
      writeSavedScroll(key, window.scrollY);
    };

    const onScroll = () => {
      if (restoringRef.current || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        persistCurrentScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", persistCurrentScroll);
    window.addEventListener("beforeunload", persistCurrentScroll);

    return () => {
      cancelRestore();
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", persistCurrentScroll);
      window.removeEventListener("beforeunload", persistCurrentScroll);
    };
  }, [pathname]);

  return null;
}

export function ClientChrome() {
  return (
    <>
      <RouteScrollManager />
      <FirstVisitLoader />
      <WhatsAppFab />
      <AnalyticsScripts />
    </>
  );
}
