"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ScrollSpectrumBar } from "@/components/ScrollSpectrumBar";

const LazyMobileMenu = dynamic(
  () => import("@/components/MobileMenu").then((m) => m.MobileMenu),
  { ssr: false }
);

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasOpenedMenu, setHasOpenedMenu] = useState(false);

  const openMenu = () => {
    setHasOpenedMenu(true);
    setMenuOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="The Creative Unit Home"
            className="flex shrink-0 items-center py-1 transition-transform duration-200 hover:scale-[1.02]"
          >
            <Image
              src={siteConfig.logoDarkPath}
              alt={siteConfig.logoAlt}
              width={165}
              height={45}
              priority
              className="h-7 w-auto sm:h-9 lg:h-10"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3.5 lg:flex xl:gap-5"
          >
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-1 text-xs font-bold uppercase tracking-[0.12em] transition xl:tracking-[0.16em] ${
                    active ? "text-blue" : "text-navy/80 hover:text-blue"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-blue"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/contact"
                className="group hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-blue sm:inline-flex"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-navy/20 text-navy transition hover:border-blue hover:text-blue lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <ScrollSpectrumBar />
      </header>

      {hasOpenedMenu ? (
        <LazyMobileMenu
          open={menuOpen}
          pathname={pathname}
          onClose={() => setMenuOpen(false)}
        />
      ) : null}
    </>
  );
}
