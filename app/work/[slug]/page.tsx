import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { cases, getCaseBySlug } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";
import { ReelPlayer } from "@/components/ReelPlayer";
import { CaseViewTracker } from "@/components/CaseViewTracker";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) {
    return buildPageMetadata({
      title: "Case Not Found",
      description: "Requested case study could not be found.",
      path: `/work/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${item.brandName} — ${item.sector}`,
    description: item.summary,
    path: `/work/${item.slug}`,
  });
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);

  if (!item) {
    notFound();
  }

  const primaryService = getServiceBySlug(item.servicesDelivered[0] || "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <CaseViewTracker
        slug={item.slug}
        brandName={item.brandName}
        sector={item.sector}
      />

      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-mist transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Our Work
      </Link>

      {/* Case Hero */}
      <header className="mt-8 grid gap-10 border-b border-white/15 pb-12 sm:pb-14 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className="rounded-full px-3 py-1 font-bold uppercase tracking-[0.16em] text-black"
              style={{ backgroundColor: item.accentColor }}
            >
              {item.sector}
            </span>
            <span className="font-mono text-mist">{item.instagramHandle}</span>
          </div>

          <h1 className="font-display text-4xl uppercase leading-[0.96] text-ink sm:text-5xl lg:text-6xl">
            {item.brandName}
          </h1>

          <p className="font-editorial text-2xl italic text-stack-yellow">
            {item.headline}
          </p>

          <p className="text-base leading-relaxed text-ink-muted">{item.summary}</p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-surface px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-teal hover:text-stack-teal sm:w-auto"
            >
              <ExternalLink className="h-4 w-4" />
              See the live work
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <Link
              href={
                primaryService
                  ? `/contact?service=${encodeURIComponent(primaryService.title)}`
                  : "/contact"
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-stack-orange px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-yellow sm:w-auto"
            >
              Start a similar project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-surface lg:col-span-6">
          <Image
            src={item.coverImage}
            alt={item.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover"
          />
        </div>
      </header>

      {/* Services Delivered & Execution */}
      <section className="grid gap-10 border-b border-white/15 py-12 sm:py-16 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl uppercase text-ink sm:text-3xl">
            Services Delivered
          </h2>
          <div className="flex flex-wrap gap-2">
            {item.servicesDelivered.map((serviceSlug) => {
              const service = getServiceBySlug(serviceSlug);
              return (
                <Link
                  key={serviceSlug}
                  href={`/services/${serviceSlug}`}
                  className="rounded-full border border-white/20 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:border-stack-yellow hover:text-stack-yellow"
                >
                  {service ? service.title : serviceSlug}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl uppercase text-ink sm:text-3xl">
            What We Built Together
          </h2>
          <ul className="space-y-3">
            {item.approach.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-4 rounded-xl border border-white/12 bg-surface p-4 text-sm text-ink-muted"
              >
                <span className="font-mono text-xs font-bold text-stack-orange">
                  0{index + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reels & Campaign Frames */}
      <section className="pt-12 sm:pt-16">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-teal">
              Reels &amp; Visual Deliverables
            </p>
            <h2 className="mt-1 font-display text-2xl uppercase text-ink sm:text-3xl lg:text-4xl">
              Content Cadence For {item.brandName}
            </h2>
          </div>
          <a
            href={item.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 break-all text-xs font-bold uppercase tracking-[0.14em] text-stack-yellow hover:underline sm:shrink-0 sm:tracking-[0.16em]"
          >
            View live feed {item.instagramHandle}
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {item.reels.map((reel) => (
            <ReelPlayer
              key={reel.id}
              title={reel.title}
              posterSrc={reel.posterSrc}
              posterAlt={reel.posterAlt}
              videoSrc={reel.videoSrc}
              aspect={reel.aspect}
              badge={reel.isPlaceholder ? `${reel.format} · Slot Ready` : reel.format}
              caption={reel.caption}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
