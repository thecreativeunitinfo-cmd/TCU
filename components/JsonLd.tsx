import React from "react";
import { SITE_URL, siteConfig } from "@/content/site";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: `${siteConfig.positioning}. ${siteConfig.tagline}`,
    url: SITE_URL,
    logo: `${SITE_URL}${siteConfig.logoPath}`,
    image: `${SITE_URL}${siteConfig.logoPath}`,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.title,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.officeAddress,
      addressLocality: siteConfig.contact.officeCity,
      addressRegion: siteConfig.contact.officeRegion,
      postalCode: siteConfig.contact.officePostalCode,
      addressCountry: "IN",
    },
    areaServed: siteConfig.contact.localSeoAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    sameAs: [
      siteConfig.socials.instagramMain.url,
      siteConfig.socials.instagramInside.url,
      siteConfig.socials.instagramUnfiltered.url,
      siteConfig.socials.facebook.url,
      siteConfig.socials.youtube.url,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
