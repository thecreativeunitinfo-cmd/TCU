import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="tcu-offset-magenta max-w-3xl space-y-6 rounded-[14px] border-[1.5px] border-navy bg-paper p-7 sm:p-12">
        <div className="grid h-1.5 w-40 grid-cols-6" aria-hidden="true">
          <div className="bg-stack-orange" />
          <div className="bg-stack-red" />
          <div className="bg-stack-teal" />
          <div className="bg-stack-yellow" />
          <div className="bg-stack-magenta" />
          <div className="bg-stack-purple" />
        </div>

        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-blue">
          404 — Page not found
        </p>

        <h1 className="font-display text-4xl uppercase leading-none text-navy sm:text-5xl lg:text-6xl">
          This frame isn&apos;t in our reel.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-ink-muted">
          The link may have moved during our rebuild, or the URL was mistyped.
          Jump back to our home page, explore client case work, or start a
          conversation with the studio.
        </p>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
          >
            Back to Home
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/clients"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            Our Clients
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
