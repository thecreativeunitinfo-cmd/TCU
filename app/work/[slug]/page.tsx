import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import {
  buildBreadcrumbSchema,
  buildCaseStudySchema,
  buildPageMetadata,
} from "@/lib/seo";
import { cases, getCaseBySlug } from "@/content/cases";
import { getServiceBySlug } from "@/content/services";
import { ReelPlayer } from "@/components/ReelPlayer";
import { CaseViewTracker } from "@/components/CaseViewTracker";
import { PageJsonLd } from "@/components/PageJsonLd";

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
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${item.brandName} — ${item.sector} Case Study`,
    description: item.summary,
    path: `/work/${item.slug}`,
    type: "article",
    keywords: [
      item.brandName,
      item.sector,
      ...item.servicesDelivered.map((s) => getServiceBySlug(s)?.title ?? s),
    ],
    ogImagePath: `/work/${item.slug}/opengraph-image`,
  });
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);

  if (!item) {
    notFound();
  }

  const primaryService = getServiceBySlug(item.servicesDelivered[0] || "");
  const resolvedServices = item.servicesDelivered.map(
    (s) => getServiceBySlug(s)?.title ?? s
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: item.brandName, path: `/work/${item.slug}` },
          ]),
          buildCaseStudySchema({
            name: `${item.brandName} — ${item.headline}`,
            description: item.summary,
            slug: item.slug,
            sector: item.sector,
            imagePath: item.coverImage,
            servicesUsed: resolvedServices,
          }),
        ]}
      />
      <CaseViewTracker
        slug={item.slug}
        brandName={item.brandName}
        sector={item.sector}
      />

      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Our Work
      </Link>

      {/* Case Hero */}
      <header className="mt-8 grid gap-10 border-b border-navy/12 pb-12 sm:pb-14 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-navy px-3.5 py-1 font-bold uppercase tracking-[0.16em] text-lime">
              {item.sector}
            </span>
            <span className="font-mono text-ink-muted">
              {item.instagramHandle}
            </span>
          </div>

          <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
            {item.brandName}
          </h1>

          <p className="text-lg font-bold uppercase tracking-[0.06em] text-blue sm:text-xl">
            {item.headline}
          </p>

          <p className="text-base leading-relaxed text-ink-muted">
            {item.summary}
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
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
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
            >
              Start a similar project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="tcu-offset-blue relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-paper lg:col-span-6">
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
      <section className="grid gap-10 border-b border-navy/12 py-12 sm:py-16 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl uppercase text-navy sm:text-3xl">
            Services Delivered
          </h2>
          <div className="flex flex-wrap gap-2">
            {item.servicesDelivered.map((serviceSlug) => {
              const service = getServiceBySlug(serviceSlug);
              return (
                <Link
                  key={serviceSlug}
                  href={`/services/${service ? service.slug : serviceSlug}`}
                  className="rounded-full border-[1.5px] border-navy/18 bg-paper px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-navy transition hover:border-blue hover:text-blue"
                >
                  {service ? service.title : serviceSlug}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl uppercase text-navy sm:text-3xl">
            What We Built Together
          </h2>
          <ul className="space-y-3">
            {item.approach.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-4 rounded-[12px] border-[1.5px] border-navy/12 bg-paper p-4 text-sm text-navy"
              >
                <span className="font-display text-lg font-normal text-blue">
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Reels &amp; Visual Deliverables
            </p>
            <h2 className="mt-1 font-display text-2xl uppercase text-navy sm:text-3xl lg:text-4xl">
              Content Cadence For {item.brandName}
            </h2>
          </div>
          <a
            href={item.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 break-all text-xs font-extrabold uppercase tracking-[0.14em] text-blue hover:underline sm:shrink-0 sm:tracking-[0.16em]"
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
              badge={
                reel.isPlaceholder ? `${reel.format} · Slot Ready` : reel.format
              }
              caption={reel.caption}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
