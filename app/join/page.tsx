import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { collaboratorRoles } from "@/content/roles";
import { siteConfig } from "@/content/site";
import { PageJsonLd } from "@/components/PageJsonLd";

const JoinShowcase = dynamic(
  () => import("@/components/JoinShowcase").then((m) => m.JoinShowcase),
  {
    loading: () => (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-64 rounded-[14px] border-[1.5px] border-navy/15 bg-paper" />
      </div>
    ),
  }
);

export const metadata = buildPageMetadata({
  title: "Join The Unit — Freelance & Production Collaborator Network",
  description:
    "Register as a freelance creator, influencer, photographer, videographer, video editor, graphic designer, or web developer with The Creative Unit across Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.",
  path: "/join",
  keywords: collaboratorRoles.map((r) => `${r.title} jobs Chhatrapati Sambhajinagar`),
  ogImagePath: "/join/opengraph-image",
});

export default function JoinPage() {
  return (
    <>
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Join", path: "/join" },
          ]),
          buildWebPageSchema({
            name: "Collaborator Network — Join The Creative Unit",
            description:
              "Apply to collaborate on shoots, content production, design, and web projects across Maharashtra.",
            path: "/join",
          }),
        ]}
      />

      {/* Visual Split Header */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <header className="space-y-5 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Collaborator Network · 8 Craft Disciplines
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Build Campaigns &amp; Productions With The Unit.
              </h1>
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                We collaborate with independent talent across{" "}
                {siteConfig.contact.citiesServed.join(", ")} (including Aurangabad). Pick
                your craft discipline below to pre-fill the application—every registration
                lands directly in our Collaborators sheet and opens WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#register-form"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
                >
                  Apply to the roster
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/divisions"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
                >
                  Explore our 4 divisions
                </Link>
              </div>
            </header>

            <div className="lg:col-span-6">
              <div className="tcu-offset-blue relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-paper">
                <Image
                  src="/images/join/crew-collaboration.jpg"
                  alt="The Creative Unit crew collaborating in natural studio daylight"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <JoinShowcase />
    </>
  );
}
