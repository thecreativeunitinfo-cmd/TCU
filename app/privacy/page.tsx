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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <header className="space-y-4 border-b border-white/15 pb-8 sm:pb-10">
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

        <div className="mt-8 space-y-6">
          {siteConfig.privacy.sections.map((section) => (
            <section key={section.heading} className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="font-display text-xl uppercase tracking-wide text-ink sm:text-2xl">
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
            className="inline-block rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:border-stack-yellow hover:text-stack-yellow"
          >
            Contact studio regarding your data
          </Link>
        </div>
      </div>
    </div>
  );
}
