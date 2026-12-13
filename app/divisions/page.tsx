import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { divisions } from "@/content/divisions";
import { DivisionCard } from "@/components/DivisionCard";

export const metadata = buildPageMetadata({
  title: "Creative Divisions",
  description:
    "Discover the four divisions of The Creative Unit: @thecreativeunit.in, Inside TCU (@inside.tcu), Unfiltered TCU (@unfiltered.tcu), and TCU AI Productions.",
  path: "/divisions",
});

export default function DivisionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Four Creative Divisions
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Dedicated Channels For Client Craft, Studio BTS, City Culture &amp; AI Film.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Each division operates with its own creative lens while feeding back into one
          integrated agency ecosystem.
        </p>
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {divisions.map((division, idx) => (
          <DivisionCard key={division.slug} division={division} index={idx} />
        ))}
      </section>
    </div>
  );
}
