import React from "react";
import { brands } from "@/content/brands";

// Client names appear as TEXT ONLY across both marquees (no client logos).
export function NameMarquee() {
  const midpoint = Math.ceil(brands.length / 2);
  const rowOne = brands.slice(0, midpoint);
  const rowTwo = brands.slice(midpoint);

  return (
    <section
      aria-label="Client brand roster"
      className="tcu-lazy-section marquee-wrapper overflow-hidden border-y border-navy/15 bg-navy py-8 text-white"
    >
      <div className="space-y-4">
        <div className="overflow-hidden">
          <div className="animate-marquee-left items-center gap-5 px-4 sm:gap-8 sm:px-0">
            {[...rowOne, ...rowOne].map((brand, idx) => (
              <span
                key={`row1-${brand.slug}-${idx}`}
                className="inline-flex shrink-0 items-center gap-5 sm:gap-8"
              >
                <span className="font-display text-xl uppercase tracking-wider text-white sm:text-2xl lg:text-3xl">
                  {brand.name}
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-lime"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-right items-center gap-5 px-4 sm:gap-8 sm:px-0">
            {[...rowTwo, ...rowTwo].map((brand, idx) => (
              <span
                key={`row2-${brand.slug}-${idx}`}
                className="inline-flex shrink-0 items-center gap-5 sm:gap-8"
              >
                <span className="font-display text-xl uppercase tracking-wider text-white/90 sm:text-2xl lg:text-3xl">
                  {brand.name}
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-magenta"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
