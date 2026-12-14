import React from "react";
import Link from "next/link";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { PageJsonLd } from "@/components/PageJsonLd";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How The Creative Unit collects, stores, and handles project enquiries and collaborator registrations submitted through thecreativeunit.in.",
  path: "/privacy",
  keywords: ["privacy policy", "data retention", "The Creative Unit legal"],
  ogImagePath: "/opengraph-image",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
          buildWebPageSchema({
            name: "Privacy Policy — The Creative Unit",
            description:
              "Information collection, n8n/Google Sheets lead handling, analytics, and data deletion requests.",
            path: "/privacy",
          }),
        ]}
      />
      <div className="max-w-3xl">
        <header className="space-y-4 border-b border-navy/12 pb-8 sm:pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
            Legal &amp; Data Handling
          </p>
          <h1 className="font-display text-4xl uppercase leading-none text-navy sm:text-5xl">
            {siteConfig.privacy.title}
          </h1>
          <p className="font-mono text-xs text-ink-muted">
            Last updated: {siteConfig.privacy.lastUpdated} · {siteConfig.name}
          </p>
        </header>

        <div className="mt-8 space-y-6">
          {siteConfig.privacy.sections.map((section) => (
            <section
              key={section.heading}
              className="space-y-2 border-b border-navy/10 pb-5"
            >
              <h2 className="font-display text-xl uppercase tracking-wide text-navy sm:text-2xl">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-block rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:border-blue hover:text-blue"
          >
            Contact studio regarding your data
          </Link>
        </div>
      </div>
    </div>
  );
}
