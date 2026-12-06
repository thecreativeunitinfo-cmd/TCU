import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { aiProductionsDetail } from "@/content/divisions";
import { siteConfig } from "@/content/site";
import { ReelPlayer } from "@/components/ReelPlayer";

export const metadata = buildPageMetadata({
  title: "TCU AI Productions",
  description:
    "TCU AI Productions builds AI brand films, commercial ad concepts, and bespoke AI visuals—featuring our 45-second Marathi historical film on Chhatrapati Sambhajinagar.",
  path: "/divisions/ai-productions",
});

export default function AiProductionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <Link
        href="/divisions"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-mist transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        All Divisions
      </Link>

      <header className="mt-8 max-w-4xl space-y-5 border-b border-white/15 pb-10 sm:pb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-stack-teal/40 bg-navy/40 px-3.5 py-1">
          <span className="h-2 w-2 rounded-full bg-stack-teal" />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-stack-teal">
            {aiProductionsDetail.eyebrow}
          </span>
        </div>

        <h1 className="font-display text-4xl uppercase leading-[0.96] text-ink sm:text-5xl lg:text-6xl">
          {aiProductionsDetail.headline}
        </h1>

        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          {aiProductionsDetail.lead}
        </p>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href={`/contact?service=${encodeURIComponent("AI-Powered Creativity")}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-stack-teal px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow sm:w-auto"
          >
            Commission an AI Production
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={siteConfig.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-red hover:text-stack-yellow sm:w-auto"
          >
            <Film className="h-4 w-4" />
            YouTube {siteConfig.socials.youtube.handle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Flagship 45-second Marathi Film Showreel */}
      <section className="border-b border-white/15 py-12 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-yellow">
              Flagship Showreel · {aiProductionsDetail.badgeLabel}
            </p>
            <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">
              {aiProductionsDetail.showreel.title}
            </h2>
            <p className="text-sm text-ink-muted">
              {aiProductionsDetail.showreel.subtitle}
            </p>
          </div>
          <span className="rounded-full border border-white/20 bg-surface px-3.5 py-1.5 font-mono text-xs text-mist">
            {aiProductionsDetail.showreel.durationLabel}
          </span>
        </div>

        <ReelPlayer
          title={aiProductionsDetail.showreel.title}
          posterSrc={aiProductionsDetail.showreel.posterSrc}
          posterAlt={aiProductionsDetail.showreel.posterAlt}
          videoSrc={aiProductionsDetail.showreel.videoSrc}
          youtubeId={aiProductionsDetail.showreel.youtubeId}
          aspect="16:9"
          badge={aiProductionsDetail.badgeLabel}
          caption="45-second Marathi narrative film on Chhatrapati Sambhajinagar · Higgsfield workflow"
        />
      </section>

      {/* What TCU AI Productions Makes */}
      <section className="pt-12 sm:pt-16">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-orange">
            Division Deliverables
          </p>
          <h2 className="font-display text-3xl uppercase text-ink sm:text-4xl">
            What TCU AI Productions Makes
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {aiProductionsDetail.capabilities.map((cap) => (
            <article
              key={cap.title}
              className="rounded-2xl border border-white/15 bg-surface p-6"
            >
              <span
                className="mb-3 block h-1.5 w-10 rounded-full"
                style={{ backgroundColor: cap.accentColor }}
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl uppercase tracking-wide text-ink">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {cap.description}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-mist">
                Labelled: {aiProductionsDetail.badgeLabel}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
