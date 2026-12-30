import React from "react";
import { SITE_URL, siteConfig } from "@/content/site";

export function JsonLd() {
  const heroImageUrl = `${SITE_URL}${siteConfig.hero.heroImageSrc}`;
  const teamImageUrl = `${SITE_URL}${siteConfig.about.teamImageSrc}`;
  const founderImageUrl = `${SITE_URL}${siteConfig.founder.imageSrc}`;
  const studioDeskImageUrl = `${SITE_URL}${siteConfig.contact.studioImageSrc}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#team-the-creative-unit-photo`,
        name: "The Creative Unit Team Photo",
        caption: siteConfig.about.teamCaption,
        description: siteConfig.about.teamImageAlt,
        url: teamImageUrl,
        contentUrl: teamImageUrl,
        encodingFormat: "image/jpeg",
        width: 1920,
        height: 1080,
        keywords:
          "The Creative Unit, The Creative Unit team, Shubham S. Toke, Shubham Toke, Yash Ghodele, Chhatrapati Sambhajinagar",
        about: [
          { "@id": `${SITE_URL}/#organization` },
          { "@id": `${SITE_URL}/#shubham-toke` },
          { "@id": `${SITE_URL}/#yash-ghodele` },
        ],
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#founder-shubham-toke-photo`,
        name: "Shubham S. Toke — Founder & Head of Operations",
        caption: `${siteConfig.founder.name} (${siteConfig.founder.alternateName}), ${siteConfig.founder.title} at ${siteConfig.name}`,
        description: siteConfig.founder.imageAlt,
        url: founderImageUrl,
        contentUrl: founderImageUrl,
        encodingFormat: "image/jpeg",
        width: 1086,
        height: 1448,
        keywords:
          "Shubham S. Toke, Shubham Toke, The Creative Unit Founder, Chhatrapati Sambhajinagar",
        about: [
          { "@id": `${SITE_URL}/#shubham-toke` },
          { "@id": `${SITE_URL}/#organization` },
        ],
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#studio-desk-founder-photo`,
        name: "The Creative Unit Studio Desk — Shubham S. Toke",
        caption: siteConfig.contact.studioImageAlt,
        description: siteConfig.contact.studioImageAlt,
        url: studioDeskImageUrl,
        contentUrl: studioDeskImageUrl,
        encodingFormat: "image/jpeg",
        width: 1920,
        height: 1080,
        keywords:
          "Shubham S. Toke, Shubham Toke, The Creative Unit studio, Tridal Apartment Naralibag",
        about: [
          { "@id": `${SITE_URL}/#shubham-toke` },
          { "@id": `${SITE_URL}/#organization` },
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#shubham-toke`,
        name: siteConfig.founder.name,
        alternateName: [siteConfig.founder.alternateName, "Shubham S Toke"],
        jobTitle: siteConfig.founder.title,
        url: `${SITE_URL}/about#leadership`,
        image: [
          { "@id": `${SITE_URL}/#founder-shubham-toke-photo` },
          { "@id": `${SITE_URL}/#studio-desk-founder-photo` },
          { "@id": `${SITE_URL}/#team-the-creative-unit-photo` },
        ],
        worksFor: { "@id": `${SITE_URL}/#organization` },
        knowsAbout: siteConfig.founder.focusAreas,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#yash-ghodele`,
        name: siteConfig.developer.name,
        alternateName: ["Yash Ghodele TCU", "Yash Ghodele Developer"],
        jobTitle: siteConfig.developer.role,
        url: siteConfig.developer.portfolioUrl,
        sameAs: [siteConfig.developer.portfolioUrl],
        image: [{ "@id": `${SITE_URL}/#team-the-creative-unit-photo` }],
        worksFor: { "@id": `${SITE_URL}/#organization` },
        knowsAbout: [
          "Web Development",
          "Next.js",
          "React",
          "Technical SEO",
          "Cloudflare Workers",
        ],
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: `${siteConfig.positioning}. ${siteConfig.tagline}`,
        url: SITE_URL,
        foundingDate: siteConfig.founded,
        logo: `${SITE_URL}${siteConfig.logoPath}`,
        image: [
          heroImageUrl,
          { "@id": `${SITE_URL}/#team-the-creative-unit-photo` },
          { "@id": `${SITE_URL}/#founder-shubham-toke-photo` },
          { "@id": `${SITE_URL}/#studio-desk-founder-photo` },
        ],
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        hasMap: siteConfig.contact.googleBusinessProfileUrl,
        founder: { "@id": `${SITE_URL}/#shubham-toke` },
        employee: [
          { "@id": `${SITE_URL}/#shubham-toke` },
          { "@id": `${SITE_URL}/#yash-ghodele` },
        ],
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
        creator: { "@id": `${SITE_URL}/#yash-ghodele` },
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
