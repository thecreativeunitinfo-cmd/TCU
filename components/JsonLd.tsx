import React from "react";
import { SITE_URL, siteConfig } from "@/content/site";

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: `${siteConfig.positioning}. ${siteConfig.tagline}`,
        url: SITE_URL,
        foundingDate: siteConfig.founded,
        logo: `${SITE_URL}${siteConfig.logoPath}`,
        image: `${SITE_URL}${siteConfig.hero.heroImageSrc}`,
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        hasMap: siteConfig.contact.googleBusinessProfileUrl,
        founder: {
          "@type": "Person",
          name: siteConfig.founder.name,
          jobTitle: siteConfig.founder.title,
          image: `${SITE_URL}${siteConfig.founder.imageSrc}`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.officeStreetAddress,
          addressLocality: siteConfig.contact.officeCity,
          addressRegion: siteConfig.contact.officeRegion,
          postalCode: siteConfig.contact.officePostalCode,
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phoneDisplay,
          email: siteConfig.contact.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        areaServed: siteConfig.contact.localSeoAreas.map((city) => ({
          "@type": "City",
          name: city,
        })),
        knowsAbout: siteConfig.founder.focusAreas,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        sameAs: [
          siteConfig.socials.instagramMain.url,
          siteConfig.socials.instagramInside.url,
          siteConfig.socials.instagramUnfiltered.url,
          siteConfig.socials.facebook.url,
          siteConfig.socials.youtube.url,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: siteConfig.name,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
