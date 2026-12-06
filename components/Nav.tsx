"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { MobileMenu } from "@/components/MobileMenu";
import { ScrollSpectrumBar } from "@/components/ScrollSpectrumBar";

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/12 bg-[#070709]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="The Creative Unit Home"
            className="flex shrink-0 items-center py-1"
          >
            <Image
              src={siteConfig.logoPath}
              alt={siteConfig.logoAlt}
              width={165}
              height={45}
              priority
              className="h-7 w-auto sm:h-9 lg:h-10"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {siteConfig.nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] transition xl:tracking-[0.16em] ${
                    active
                      ? "text-stack-yellow"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/contact"
              className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:border-stack-orange hover:bg-stack-orange sm:inline-flex"
            >
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-ink transition hover:border-stack-yellow hover:text-stack-yellow lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <ScrollSpectrumBar />
      </header>

      <MobileMenu
        open={menuOpen}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
