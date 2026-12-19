"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const HASH_ROUTE_MAP: Record<string, string> = {
  "#about": "/about",
  "#services": "/services",
  "#work": "/clients",
  "#our-work": "/clients",
  "#clients": "/clients",
  "#channels": "/about#channels",
  "#divisions": "/about#channels",
  "#ai-productions": "/channels/ai-productions",
  "#join": "/join",
  "#join-the-unit": "/join",
  "#contact": "/contact",
};

/**
 * Preserves shared links from the legacy single-page hash-routed index.html
 * by redirecting known hash fragments to their dedicated Next.js App Router pages.
 */
export function HashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    const target = HASH_ROUTE_MAP[hash];
    if (target) {
      router.replace(target);
    }
  }, [router]);

  return null;
}
