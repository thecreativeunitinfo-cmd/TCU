import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/content/site";

export const CORE_SEO_KEYWORDS = [
  "The Creative Unit",
  "TCU",
  "creative agency Chhatrapati Sambhajinagar",
  "digital marketing agency Aurangabad",
  "brand management Maharashtra",
  "reel production Pune Mumbai Nashik",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImagePath?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

export function canonicalForPath(path: string): string {
  const normalizedPath = path === "/" ? "" : path;
  return `${SITE_URL}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImagePath,
  ogImageAlt,
  type = "website",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = canonicalForPath(path);
  const fullTitle =
    path === "/"
      ? `${siteConfig.name} — ${siteConfig.positioning}`
      : `${title} | ${siteConfig.name}`;
  const mergedKeywords = Array.from(
    new Set([...keywords, ...CORE_SEO_KEYWORDS])
  );
  const imageAlt = ogImageAlt ?? `${title} — ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      ...(ogImagePath
        ? {
            images: [
              {
                url: ogImagePath,
                width: 1200,
                height: 630,
                alt: imageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImagePath ? { images: [ogImagePath] } : {}),
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalForPath(item.path),
    })),
  };
}

export function buildWebPageSchema({
  name,
  description,
  path,
  pageType = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = canonicalForPath(path);
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildServiceSchema({
  name,
  description,
  slug,
  subServices,
}: {
  name: string;
  description: string;
  slug: string;
  subServices: string[];
}) {
  const url = canonicalForPath(`/services/${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: siteConfig.contact.localSeoAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} Deliverables`,
      itemListElement: subServices.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
        },
      })),
    },
  };
}

export function buildCaseStudySchema({
  name,
  description,
  slug,
  sector,
  imagePath,
  servicesUsed,
}: {
  name: string;
  description: string;
  slug: string;
  sector: string;
  imagePath: string;
  servicesUsed: string[];
}) {
  const url = canonicalForPath(`/work/${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name,
    headline: name,
    description,
    url,
    image: `${SITE_URL}${imagePath}`,
    genre: sector,
    keywords: [sector, ...servicesUsed].join(", "),
    creator: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildServicesItemListSchema(
  items: Array<{ name: string; slug: string; position: number }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Creative Unit — Services 2026",
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: canonicalForPath(`/services/${item.slug}`),
    })),
  };
}

export function buildVideoObjectSchema({
  name,
  description,
  thumbnailPath,
  contentPath,
  path,
  duration,
  inLanguage = "en",
}: {
  name: string;
  description: string;
  thumbnailPath: string;
  contentPath?: string | null;
  path: string;
  duration?: string;
  inLanguage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: `${SITE_URL}${thumbnailPath}`,
    ...(contentPath ? { contentUrl: `${SITE_URL}${contentPath}` } : {}),
    ...(duration ? { duration } : {}),
    inLanguage,
    creator: { "@id": `${SITE_URL}/#organization` },
    url: canonicalForPath(path),
  };
}
