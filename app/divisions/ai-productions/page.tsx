import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import {
  SITE_URL,
  siteConfig,
} from "@/content/site";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalForPath,
} from "@/lib/seo";
import { aiProductionsDetail } from "@/content/divisions";
import { ReelPlayer } from "@/components/ReelPlayer";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "TCU AI Productions — AI Brand Films & Speculative Ad Studio",
  description:
    "TCU AI Productions builds AI brand films, commercial ad concepts, and bespoke AI visuals—featuring our 45-second Marathi historical film on Chhatrapati Sambhajinagar crafted with Higgsfield.",
  path: "/divisions/ai-productions",
  keywords: [
    "TCU AI Productions",
    "AI brand film India",
    "Marathi AI historical film Chhatrapati Sambhajinagar",
    "Higgsfield AI commercial production",
    "AI visual by TCU",
  ],
  ogImagePath: "/divisions/ai-productions/opengraph-image",
});

export default function AiProductionsPage() {
  const aiFilmSchema = {
    "@type": "VideoObject",
    name: aiProductionsDetail.showreel.title,
    description: aiProductionsDetail.showreel.subtitle,
    thumbnailUrl: `${SITE_URL}${aiProductionsDetail.showreel.posterSrc}`,
    duration: "PT45S",
    inLanguage: "mr",
    creator: { "@id": `${SITE_URL}/#organization` },
    url: canonicalForPath("/divisions/ai-productions"),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Divisions", path: "/divisions" },
            {
              name: "TCU AI Productions",
              path: "/divisions/ai-productions",
            },
          ]),
          aiFilmSchema,
        ]}
      />
      <Link
        href="/divisions"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        All Divisions
      </Link>

      <header className="mt-8 max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue/25 bg-paper px-3.5 py-1">
          <span className="h-2 w-2 rounded-full bg-blue" />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue">
            {aiProductionsDetail.eyebrow}
          </span>
        </div>

        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          {aiProductionsDetail.headline}
        </h1>

        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          {aiProductionsDetail.lead}
        </p>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href={`/contact?service=${encodeURIComponent("AI Content & AI Films")}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
          >
            Commission an AI Production
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={siteConfig.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            <Film className="h-4 w-4" />
            YouTube {siteConfig.socials.youtube.handle}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Flagship 45-second Marathi Film Showreel */}
      <section className="border-b border-navy/12 py-12 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Flagship Showreel · {aiProductionsDetail.badgeLabel}
            </p>
            <h2 className="font-display text-3xl uppercase text-navy sm:text-4xl">
              {aiProductionsDetail.showreel.title}
            </h2>
            <p className="text-sm text-ink-muted">
              {aiProductionsDetail.showreel.subtitle}
            </p>
          </div>
          <span className="rounded-full border border-navy/15 bg-paper px-3.5 py-1.5 font-mono text-xs font-semibold text-navy">
            {aiProductionsDetail.showreel.durationLabel}
          </span>
        </div>

        <div className="tcu-offset-blue rounded-[14px]">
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
        </div>
      </section>

      {/* What TCU AI Productions Makes */}
      <section className="pt-12 sm:pt-16">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
            Division Deliverables
          </p>
          <h2 className="font-display text-3xl uppercase text-navy sm:text-4xl">
            What TCU AI Productions Makes
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {aiProductionsDetail.capabilities.map((cap) => (
            <article
              key={cap.title}
              className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-6"
            >
              <span
                className="mb-3 block h-1.5 w-10 rounded-full"
                style={{ backgroundColor: cap.accentColor }}
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl uppercase tracking-wide text-navy">
                {cap.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {cap.description}
              </p>
              <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-blue">
                Labelled: {aiProductionsDetail.badgeLabel}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
