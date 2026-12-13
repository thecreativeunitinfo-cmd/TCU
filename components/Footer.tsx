import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";
import { TrackedLink } from "@/components/TrackedLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-navy-deep text-ink">
      {/* Six-layer logo spectrum bar */}
      <div className="grid h-1.5 w-full grid-cols-6" aria-hidden="true">
        <div className="bg-stack-orange" />
        <div className="bg-stack-red" />
        <div className="bg-stack-teal" />
        <div className="bg-stack-yellow" />
        <div className="bg-stack-magenta" />
        <div className="bg-stack-purple" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-20 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src={siteConfig.logoPath}
                alt={siteConfig.logoAlt}
                width={190}
                height={52}
                className="h-11 w-auto"
              />
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">
              {siteConfig.positioning}
            </p>
            <p className="font-display text-2xl uppercase tracking-wide text-ink sm:text-3xl">
              {siteConfig.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              Serving brands across{" "}
              {siteConfig.contact.citiesServed.join(", ")} from our studio in{" "}
              {siteConfig.contact.officeCity} ({siteConfig.contact.officeLegacyCity}).
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-mist">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm text-ink-muted">
                <li>
                  <Link href="/" className="transition hover:text-ink">
                    Home
                  </Link>
                </li>
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/divisions/ai-productions" className="transition hover:text-ink">
                    TCU AI Productions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-mist">
                Channels
              </h2>
              <ul className="space-y-2.5 text-sm text-ink-muted">
                <li>
                  <a
                    href={siteConfig.socials.instagramMain.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-ink"
                  >
                    {siteConfig.socials.instagramMain.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.instagramInside.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-ink"
                  >
                    {siteConfig.socials.instagramInside.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.instagramUnfiltered.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-ink"
                  >
                    {siteConfig.socials.instagramUnfiltered.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-ink"
                  >
                    YouTube {siteConfig.socials.youtube.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-ink"
                  >
                    Facebook Page
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-mist">
                Studio &amp; Direct
              </h2>
              <ul className="space-y-3 text-sm text-ink-muted">
                <li>
                  <TrackedLink
                    href={siteConfig.contact.phoneHref}
                    eventParams={{ location: "footer" }}
                    className="inline-flex items-center gap-2 font-semibold text-lime transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-lime" />
                    {siteConfig.contact.phoneDisplay}
                  </TrackedLink>
                </li>
                <li>
                  <TrackedLink
                    href={buildWhatsAppUrl("Hi TCU team, I would like to connect.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventParams={{ location: "footer" }}
                    className="inline-flex items-center gap-1.5 text-stack-teal transition hover:underline"
                  >
                    Chat on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TrackedLink>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-center gap-2 break-all transition hover:text-ink"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-magenta" />
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-xs leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  <span>{siteConfig.contact.officeAddress}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}.{" "}
            {siteConfig.founder.fullAttribution}.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-ink">
              Contact Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
