import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  buildBreadcrumbSchema,
  buildImageObjectSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "@/components/TrackedLink";
import { CopyActionButton } from "@/components/CopyActionButton";
import { PageJsonLd } from "@/components/PageJsonLd";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EnquiryForm = dynamic(
  () => import("@/components/EnquiryForm").then((m) => m.EnquiryForm),
  {
    loading: () => (
      <div className="h-[460px] rounded-[14px] border-[1.5px] border-navy/15 bg-white p-8 text-sm text-ink-muted">
        Loading enquiry form...
      </div>
    ),
  }
);

export const metadata = buildPageMetadata({
  title: "Contact Studio — Sambhajinagar & Pune",
  description:
    "Enquire with The Creative Unit in Naralibag, Chhatrapati Sambhajinagar (+91 77097 75505) for branding, reels, digital marketing & ads across Maharashtra.",
  path: "/contact",
  keywords: [
    "contact The Creative Unit",
    "Shubham S. Toke",
    "Shubham Toke",
    "Tridal Apartment Naralibag creative agency",
    "branding enquiry Chhatrapati Sambhajinagar",
    "WhatsApp +91 77097 75505",
  ],
  ogImagePath: "/contact/opengraph-image",
});

export default function ContactPage() {
  return (
    <>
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
            primaryImagePath: siteConfig.contact.studioImageSrc,
          }),
          buildImageObjectSchema({
            id: "contact-studio-desk-image",
            name: `${siteConfig.founder.name} at The Creative Unit Studio Desk`,
            caption: siteConfig.contact.studioImageAlt,
            description: siteConfig.contact.studioImageAlt,
            imagePath: siteConfig.contact.studioImageSrc,
            width: 1920,
            height: 1080,
            pagePath: "/contact",
            representativeOfPage: true,
            keywords: [
              "Shubham S. Toke",
              "Shubham Toke",
              "The Creative Unit",
              "Tridal Apartment Naralibag",
            ],
            aboutIds: ["shubham-toke", "organization"],
          }),
        ]}
      />

      {/* Contact Hero Header */}
      <section className="tcu-light-grid border-b border-navy/12 bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <header className="space-y-4 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Contact &amp; Project Brief
              </p>
              <h1 className="font-display text-4xl uppercase leading-[0.95] text-navy sm:text-5xl lg:text-6xl">
                Let&apos;s Build Something People Remember.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Based at {siteConfig.contact.officeCity} (
                {siteConfig.contact.officeLegacyCity}
                ), working with brands across{" "}
                {siteConfig.contact.citiesServed.join(", ")}. Every brief is
                logged cleanly and hands off straight to WhatsApp.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <TrackedLink
                  href={buildWhatsAppUrl(
                    "Hi The Creative Unit, I'd like to discuss a project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventParams={{ location: "contact_hero" }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
                >
                  WhatsApp Studio Directly
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </TrackedLink>
                <TrackedLink
                  href={siteConfig.contact.phoneHref}
                  eventParams={{ location: "contact_hero" }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy/25 bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
                >
                  <Phone className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </TrackedLink>
              </div>
            </header>

            <div className="lg:col-span-5">
              <div className="tcu-offset-blue relative aspect-video w-full overflow-hidden rounded-[14px] border-[1.5px] border-navy bg-navy">
                <Image
                  src={siteConfig.contact.studioImageSrc}
                  alt={siteConfig.contact.studioImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 490px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Workspace: Form First on Mobile, Channels Left on Desktop */}
      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Project Enquiry Form (First on mobile!) */}
            <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
              <div className="mb-5 space-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  Brief Our Team
                </p>
                <h2 className="font-display text-3xl uppercase text-navy">
                  Start a Project Enquiry
                </h2>
                <p className="text-sm text-ink-muted">
                  Tap your city and primary service capability, then share your
                  campaign goals.
                </p>
              </div>
              <Suspense
                fallback={
                  <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-white p-8 text-sm text-ink-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <EnquiryForm sourcePage="/contact" />
              </Suspense>
            </div>

            {/* Direct Studio Details + Interactive Map */}
            <div className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-5">
              <div className="overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white">
                <div
                  className="grid h-1.5 w-full grid-cols-6"
                  aria-hidden="true"
                >
                  <div className="bg-stack-orange" />
                  <div className="bg-stack-red" />
                  <div className="bg-stack-teal" />
                  <div className="bg-stack-yellow" />
                  <div className="bg-stack-magenta" />
                  <div className="bg-stack-purple" />
                </div>

                <div className="space-y-5 p-6">
                  <h2 className="font-display text-2xl uppercase tracking-wide text-navy">
                    Direct Studio Channels
                  </h2>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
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
                      <CopyActionButton
                        value={siteConfig.contact.phoneDisplay}
                        label="phone number"
                      />
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-2.5">
                      <div className="flex min-w-0 items-start gap-3">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                            Email
                          </p>
                          <a
                            href={siteConfig.contact.emailHref}
                            className="break-words text-[13px] font-bold text-navy hover:text-blue sm:text-sm"
                          >
                            {siteConfig.contact.email}
                          </a>
                        </div>
                      </div>
                      <CopyActionButton
                        value={siteConfig.contact.email}
                        label="email address"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                            Office Address
                          </p>
                          <p className="text-ink-muted">
                            {siteConfig.contact.officeAddress}
                          </p>
                        </div>
                      </div>
                      <CopyActionButton
                        value={siteConfig.contact.officeAddress}
                        label="office address"
                      />
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                          Studio Hours
                        </p>
                        <p className="text-ink-muted">
                          {siteConfig.contact.officeHours}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-navy/12 pt-5 sm:flex-row sm:flex-wrap">
                    <TrackedLink
                      href={buildWhatsAppUrl(
                        "Hi The Creative Unit, I'd like to discuss a project."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventParams={{ location: "contact_page" }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-blue sm:w-auto"
                    >
                      Open WhatsApp
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </TrackedLink>

                    <a
                      href={siteConfig.contact.googleBusinessProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue sm:w-auto"
                    >
                      Google Business Profile
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white">
                <div className="flex items-center justify-between border-b border-navy/10 bg-paper px-5 py-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                    Naralibag Studio Map
                  </span>
                  <a
                    href={siteConfig.contact.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue hover:text-navy"
                  >
                    Directions
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  title="The Creative Unit Studio — Chhatrapati Sambhajinagar Map"
                  src={siteConfig.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72 lg:h-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
