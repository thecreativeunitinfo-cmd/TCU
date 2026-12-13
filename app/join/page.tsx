import React, { Suspense } from "react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { collaboratorProcess, collaboratorRoles } from "@/content/roles";
import { siteConfig } from "@/content/site";
import { JoinForm } from "@/components/JoinForm";
import { Reveal } from "@/components/Reveal";
import { PageJsonLd } from "@/components/PageJsonLd";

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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Collaborator Network
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Build Campaigns &amp; Productions With The Unit.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          We collaborate with independent talent across{" "}
          {siteConfig.contact.citiesServed.join(", ")} (including Aurangabad). Submit your
          craft and portfolio once—every registration lands directly in our Collaborators
          sheet and opens WhatsApp for quick coordination.
        </p>
      </header>

      {/* 8 Collaborator Roles */}
      <Reveal>
        <section className="border-b border-navy/12 py-12 sm:py-16">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
            Eight Disciplines
          </p>
          <h2 className="font-display text-3xl uppercase text-navy sm:text-4xl">
            Who We Collaborate With
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collaboratorRoles.map((role) => (
            <article
              key={role.slug}
              className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-5"
            >
              <span
                className="mb-3 block h-1.5 w-10 rounded-full"
                style={{ backgroundColor: role.accentColor }}
                aria-hidden="true"
              />
              <span className="font-display text-2xl text-blue">
                {role.number}
              </span>
              <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-navy">
                {role.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {role.description}
              </p>
            </article>
          ))}
        </div>
        </section>
      </Reveal>

      {/* 3-Step Onboarding + Registration Form */}
      <Reveal>
        <section className="grid gap-12 pt-12 sm:pt-16 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
              3-Step Onboarding
            </p>
            <h2 className="font-display text-3xl uppercase text-navy sm:text-4xl">
              How Collaborations Work
            </h2>
          </div>

          <div className="space-y-4">
            {collaboratorProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-5"
              >
                <span className="font-display text-lg uppercase tracking-wider text-blue">
                  {item.step}
                </span>
                <h3 className="mt-1 font-display text-xl uppercase text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 space-y-1">
            <h2 className="font-display text-3xl uppercase text-navy">
              Collaborator Registration
            </h2>
            <p className="text-sm text-ink-muted">
              Fill in your craft, base city, and a link to your best work.
            </p>
          </div>
          <Suspense
            fallback={
              <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-8 text-sm text-ink-muted">
                Loading registration form...
              </div>
            }
          >
            <JoinForm />
          </Suspense>
        </div>
        </section>
      </Reveal>
    </div>
  );
}
