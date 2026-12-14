"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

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

  const links = [{ label: "Home", href: "/" }, ...siteConfig.nav];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-nav-drawer"
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white px-5 py-5 text-navy sm:px-6 sm:py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-navy/12 pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="inline-flex items-center"
            >
              <Image
                src={siteConfig.logoDarkPath}
                alt={siteConfig.logoAlt}
                width={150}
                height={40}
                className="h-7 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition hover:border-blue hover:text-blue"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="my-auto flex flex-col gap-2 py-5"
          >
            {links.map((item, idx) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <motion.div
                  key={item.href}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.04 + idx * 0.035,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block min-h-[44px] py-1 font-display text-3xl uppercase tracking-wide transition sm:text-4xl ${
                      active ? "text-blue" : "text-navy hover:text-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-navy/12 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue sm:text-xs sm:tracking-[0.18em]">
              {siteConfig.positioning}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-blue sm:hidden"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <TrackedLink
                href={buildWhatsAppUrl(
                  "Hi TCU team, I would like to discuss a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                eventParams={{ location: "mobile_menu" }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-navy"
              >
                WhatsApp {siteConfig.contact.phoneDisplay}
                <ArrowUpRight className="h-4 w-4" />
              </TrackedLink>
              <TrackedLink
                href={siteConfig.contact.phoneHref}
                eventParams={{ location: "mobile_menu" }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border-[1.5px] border-navy/25 px-5 py-3 text-sm font-semibold text-navy transition hover:border-blue hover:text-blue"
              >
                Call Studio
              </TrackedLink>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
