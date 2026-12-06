import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How The Creative Unit collects, stores, and handles project enquiries and collaborator registrations submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <header className="space-y-4 border-b border-white/15 pb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-teal">
          Legal &amp; Data Handling
        </p>
        <h1 className="font-display text-4xl uppercase leading-none text-ink sm:text-5xl">
          {siteConfig.privacy.title}
        </h1>
        <p className="font-mono text-xs text-mist">
          Last updated: {siteConfig.privacy.lastUpdated} · {siteConfig.name}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {siteConfig.privacy.sections.map((section) => (
          <section key={section.heading} className="space-y-2 border-b border-white/10 pb-6">
            <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="inline-block border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-yellow hover:text-stack-yellow"
        >
          Contact studio regarding your data
        </Link>
      </div>
    </div>
  );
}
