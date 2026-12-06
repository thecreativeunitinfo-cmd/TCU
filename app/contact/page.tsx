import React, { Suspense } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact The Creative Unit in Chhatrapati Sambhajinagar (Aurangabad) at +91 77097 75505 or thecreativeunit.info@gmail.com for branding, reels, digital marketing, and ads across Pune, Mumbai, and Nashik.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <header className="max-w-4xl space-y-5 border-b border-white/15 pb-10 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stack-orange">
          Contact &amp; Project Brief
        </p>
        <h1 className="font-display text-4xl uppercase leading-[0.96] text-ink sm:text-5xl lg:text-6xl">
          Let&apos;s Build Something People Remember.
        </h1>
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg lg:text-xl">
          Based in {siteConfig.contact.officeCity} ({siteConfig.contact.officeLegacyCity}),
          working with brands across {siteConfig.contact.citiesServed.join(", ")}. Every
          form submission is logged for our team and hands off directly to WhatsApp.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Direct Studio Details + Map */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="space-y-5 rounded-2xl border border-white/15 bg-surface p-6">
            <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
              Direct Studio Channels
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-stack-orange" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    Phone &amp; WhatsApp
                  </p>
                  <TrackedLink
                    href={siteConfig.contact.phoneHref}
                    eventParams={{ location: "contact_page" }}
                    className="font-semibold text-ink hover:text-stack-yellow"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </TrackedLink>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-stack-magenta" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    Email
                  </p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="break-all font-semibold text-ink hover:text-stack-yellow"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stack-yellow" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    Office Address
                  </p>
                  <p className="text-ink-muted">{siteConfig.contact.officeAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-stack-teal" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-mist">
                    Studio Hours
                  </p>
                  <p className="text-ink-muted">{siteConfig.contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/12 pt-5 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href={buildWhatsAppUrl("Hi The Creative Unit, I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                eventParams={{ location: "contact_page" }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-stack-orange px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-black transition hover:bg-stack-yellow sm:w-auto"
              >
                Open WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </TrackedLink>

              <a
                href={siteConfig.contact.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-stack-teal hover:text-stack-teal sm:w-auto"
              >
                Google Business Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-surface">
            <iframe
              title="The Creative Unit Studio — Chhatrapati Sambhajinagar Map"
              src={siteConfig.contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 grayscale contrast-125 sm:h-72 lg:h-80"
            />
          </div>
        </div>

        {/* Project Enquiry Form */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 space-y-1">
            <h2 className="font-display text-3xl uppercase text-ink">
              Start a Project Enquiry
            </h2>
            <p className="text-sm text-ink-muted">
              Select the primary service and share a short brief.
            </p>
          </div>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-white/15 bg-surface p-8 text-sm text-mist">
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
