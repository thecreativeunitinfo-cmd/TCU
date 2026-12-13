import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";
import { getServiceBySlug, services } from "@/content/services";
import { getCasesByService } from "@/content/cases";
import { CaseCard } from "@/components/CaseCard";
import { PageJsonLd } from "@/components/PageJsonLd";

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const service of services) {
    params.push({ slug: service.slug });
    for (const legacy of service.legacySlugs ?? []) {
      params.push({ slug: legacy });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      description: "Requested service could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${service.title} — Services 2026`,
    description: `${service.shortDescription} Offered by The Creative Unit in Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.`,
    path: `/services/${service.slug}`,
    keywords: [service.title, ...service.subServices],
    ogImagePath: `/services/${service.slug}/opengraph-image`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedCases = getCasesByService(service.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          buildServiceSchema({
            name: service.title,
            description: service.summary,
            slug: service.slug,
            subServices: service.subServices,
          }),
        ]}
      />
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue transition hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        All Services
      </Link>

      <header className="mt-8 border-b border-navy/12 pb-10 sm:pb-12">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 rounded-[3px]"
            style={{ backgroundColor: service.accentColor }}
            aria-hidden="true"
          />
          <span className="font-display text-2xl leading-none tracking-wider text-blue">
            {service.number}
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
            Service Capability
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl uppercase leading-none text-navy sm:text-5xl lg:text-6xl">
          {service.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          {service.summary}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue sm:w-auto"
          >
            Enquire about {service.title}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
          >
            Browse client work
          </Link>
        </div>
      </header>

      {/* Sub-services & Delivery */}
      <section className="grid gap-10 border-b border-navy/12 py-12 sm:py-16 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <h2 className="font-display text-2xl uppercase text-navy sm:text-3xl">
            What&apos;s Included
          </h2>
          <ul className="space-y-3">
            {service.subServices.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[12px] border-[1.5px] border-navy/12 bg-paper p-4 text-sm text-charcoal"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 space-y-5 lg:col-span-6">
          <h2 className="font-display text-2xl uppercase text-navy sm:text-3xl">
            How TCU Delivers It
          </h2>
          <ol className="space-y-3">
            {service.howWeDeliver.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-[12px] border-[1.5px] border-navy/12 bg-paper p-4 text-sm text-charcoal"
              >
                <span className="font-display text-lg font-normal text-blue">
                  0{index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="rounded-[14px] border-[1.5px] border-navy bg-navy p-5 text-white">
            <span className="mb-2 block h-1.5 w-10 rounded-full bg-lime" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime">
              Best Fit For
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{service.idealFor}</p>
          </div>
        </div>
      </section>

      {/* Related Cases */}
      <section className="pt-12 sm:pt-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              Related Work
            </p>
            <h2 className="mt-1 font-display text-3xl uppercase text-navy sm:text-4xl">
              Brands Using {service.title}
            </h2>
          </div>
          <Link
            href={`/work?service=${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-blue hover:underline"
          >
            Filter all {service.title} work
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {relatedCases.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedCases.map((item, idx) => (
              <CaseCard key={item.slug} item={item} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-8">
            <p className="text-sm text-charcoal">
              See how we pair {service.title} with our full production workflow across
              our{" "}
              <Link href="/work" className="font-bold text-blue underline">
                client showcase
              </Link>{" "}
              and{" "}
              <Link
                href="/divisions/ai-productions"
                className="font-bold text-blue underline"
              >
                TCU AI Productions
              </Link>
              .
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
