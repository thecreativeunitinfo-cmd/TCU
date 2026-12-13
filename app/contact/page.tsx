import React, { Suspense } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TrackedLink } from "@/components/TrackedLink";
import { PageJsonLd } from "@/components/PageJsonLd";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: "Contact Studio — Chhatrapati Sambhajinagar, Pune & Mumbai",
  description:
    "Contact The Creative Unit at 8th Floor Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar (+91 77097 75505) for branding, reels, digital marketing, and ads across Pune, Mumbai, and Nashik.",
  path: "/contact",
  keywords: [
    "contact The Creative Unit",
    "Tridal Apartment Naralibag creative agency",
    "branding enquiry Chhatrapati Sambhajinagar",
    "WhatsApp +91 77097 75505",
  ],
  ogImagePath: "/contact/opengraph-image",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <PageJsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          buildWebPageSchema({
            name: "Contact The Creative Unit Studio",
            description:
              "Start a monthly brand retainer, video production shoot, or performance ads campaign with our studio.",
            path: "/contact",
            pageType: "ContactPage",
          }),
        ]}
      />
      <header className="max-w-4xl space-y-5 border-b border-navy/12 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
          Contact &amp; Project Brief
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-navy sm:text-5xl lg:text-6xl">
          Let&apos;s Build Something People Remember.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Based in {siteConfig.contact.officeCity} ({siteConfig.contact.officeLegacyCity}),
          working with brands across {siteConfig.contact.citiesServed.join(", ")}. Every
          form submission is logged cleanly and hands off directly to WhatsApp.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Direct Studio Details + Map */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="space-y-5 rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-6">
            <h2 className="font-display text-2xl uppercase tracking-wide text-navy">
              Direct Studio Channels
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                    Phone &amp; WhatsApp
                  </p>
                  <TrackedLink
                    href={siteConfig.contact.phoneHref}
                    eventParams={{ location: "contact_page" }}
                    className="font-bold text-navy hover:text-blue"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </TrackedLink>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                    Email
                  </p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="break-all font-bold text-navy hover:text-blue"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                    Office Address
                  </p>
                  <p className="text-ink-muted">{siteConfig.contact.officeAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
                    Studio Hours
                  </p>
                  <p className="text-ink-muted">{siteConfig.contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-navy/12 pt-5 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href={buildWhatsAppUrl("Hi The Creative Unit, I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                eventParams={{ location: "contact_page" }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue sm:w-auto"
              >
                Open WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </TrackedLink>

              <a
                href={siteConfig.contact.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
              >
                Google Business Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-paper">
            <iframe
              title="The Creative Unit Studio — Chhatrapati Sambhajinagar Map"
              src={siteConfig.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 sm:h-72 lg:h-80"
            />
          </div>
        </div>

        {/* Project Enquiry Form */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 space-y-1">
            <h2 className="font-display text-3xl uppercase text-navy">
              Start a Project Enquiry
            </h2>
            <p className="text-sm text-ink-muted">
              Select the primary service and share a short brief.
            </p>
          </div>
          <Suspense
            fallback={
              <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-8 text-sm text-ink-muted">
                Loading enquiry form...
              </div>
            }
          >
            <EnquiryForm sourcePage="/contact" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
