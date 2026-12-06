"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#070709] px-5 py-5 text-ink sm:px-6 sm:py-6 lg:hidden"
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-mist">
          Menu
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-ink transition hover:border-stack-yellow hover:text-stack-yellow"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2 py-5">
        <Link
          href="/"
          onClick={onClose}
          className={`min-h-[44px] py-1 font-display text-3xl uppercase tracking-wide transition sm:text-4xl ${
            pathname === "/" ? "text-stack-yellow" : "text-ink hover:text-stack-orange"
          }`}
        >
          Home
        </Link>
        {siteConfig.nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`min-h-[44px] py-1 font-display text-3xl uppercase tracking-wide transition sm:text-4xl ${
                active ? "text-stack-yellow" : "text-ink hover:text-stack-orange"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-4 border-t border-white/15 pt-5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted sm:text-xs sm:tracking-[0.18em]">
          {siteConfig.positioning}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-stack-yellow sm:hidden"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <TrackedLink
            href={buildWhatsAppUrl("Hi TCU team, I would like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            eventParams={{ location: "mobile_menu" }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-stack-orange px-5 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-stack-yellow"
          >
            WhatsApp {siteConfig.contact.phoneDisplay}
            <ArrowUpRight className="h-4 w-4" />
          </TrackedLink>
          <TrackedLink
            href={siteConfig.contact.phoneHref}
            eventParams={{ location: "mobile_menu" }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-ink transition hover:border-white"
          >
            Call Studio
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
