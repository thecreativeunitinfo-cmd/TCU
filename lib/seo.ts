import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/content/site";
import { brands } from "@/content/brands";

const BRAND_SEO_KEYWORDS = brands.map((brand) => brand.name);

export const CORE_SEO_KEYWORDS = Array.from(
  new Set([
    "The Creative Unit",
    "the creative unit",
    "TCU",
    "tcu",
    "The Creative Unit First Year Anniversary",
    "One Year Complete The Creative Unit",
    "TCU The First Take",
    "The Creative Unit Showreel",
    "Shubham S. Toke",
    "Shubham S Toke",
    "Shubham Toke",
    "Shubham Toke The Creative Unit",
    "Yash Ghodele",
    "Yash Ghodele The Creative Unit",
    "Yash Ghodele developer",
    "The Creative Unit team",
    "The Creative Unit team photos",
    "Mixtape Club",
    "creative agency Chhatrapati Sambhajinagar",
    "digital marketing agency Aurangabad",
    "brand management Maharashtra",
    "reel production Pune Mumbai Nashik Jalgaon Buldhana",
    "digital marketing agency Jalgaon Buldhana Nashik",
    ...BRAND_SEO_KEYWORDS,
  ])
);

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
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return SITE_URL;
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const cleanPath = withLeadingSlash.replace(/\/+$/, "");
  return `${SITE_URL}${cleanPath}`;
}

function toAbsoluteUrl(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return canonicalForPath(trimmed);
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImagePath = "/opengraph-image",
  ogImageAlt,
  type = "website",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = canonicalForPath(path);
  const absoluteOgImage = toAbsoluteUrl(ogImagePath);
  const normalizedTitle = title.trim();
  const fullTitle =
    path === "/" && normalizedTitle === siteConfig.name
      ? `${siteConfig.name} — Brand, Content & Digital Marketing Agency`
      : normalizedTitle.endsWith(`| ${siteConfig.name}`)
        ? normalizedTitle
        : `${normalizedTitle} | ${siteConfig.name}`;
  const mergedKeywords = Array.from(
    new Set(
      [...keywords, ...CORE_SEO_KEYWORDS]
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    )
  );
  const imageAlt = ogImageAlt ?? `${normalizedTitle} — ${siteConfig.name}`;

  return {
    title: {
      absolute: fullTitle,
    },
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
      images: [
        {
          url: absoluteOgImage,
          secureUrl: absoluteOgImage,
          type: "image/png",
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: absoluteOgImage,
          alt: imageAlt,
        },
      ],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const leafPath = items[items.length - 1]?.path ?? "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalForPath(leafPath)}#breadcrumb`,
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
  primaryImagePath,
}: {
  name: string;
  description: string;
  path: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  primaryImagePath?: string;
}) {
  const url = canonicalForPath(path);
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(primaryImagePath
      ? { primaryImageOfPage: toAbsoluteUrl(primaryImagePath) }
      : {}),
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
}

export function buildImageObjectSchema({
  id,
  name,
  caption,
  description,
  imagePath,
  width,
  height,
  pagePath,
  keywords = [],
  aboutIds = ["organization"],
  representativeOfPage = false,
}: {
  id: string;
  name: string;
  caption: string;
  description: string;
  imagePath: string;
  width: number;
  height: number;
  pagePath: string;
  keywords?: string[];
  aboutIds?: string[];
  representativeOfPage?: boolean;
}) {
  const absoluteImageUrl = toAbsoluteUrl(imagePath);
  const pageUrl = canonicalForPath(pagePath);
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#${id}`,
    name,
    caption,
    description,
    url: absoluteImageUrl,
    contentUrl: absoluteImageUrl,
    encodingFormat: "image/jpeg",
    width,
    height,
    representativeOfPage,
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    about: aboutIds.map((targetId) => ({ "@id": `${SITE_URL}/#${targetId}` })),
    creator: { "@id": `${SITE_URL}/#organization` },
    copyrightHolder: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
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

export function buildServicesItemListSchema(
  items: Array<{ name: string; slug: string; position: number }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${canonicalForPath("/services")}#services-list`,
    name: "The Creative Unit — Services 2026",
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: canonicalForPath(`/services/${item.slug}`),
    })),
  };
}

export function buildVideoObjectSchema({
  id,
  name,
  description,
  thumbnailPath,
  contentPath,
  embedUrl,
  sameAs,
  path,
  duration,
  encodingFormat,
  width,
  height,
  keywords,
  isFamilyFriendly = true,
  uploadDate = `${siteConfig.founded}T00:00:00+05:30`,
  inLanguage = "en",
}: {
  id?: string;
  name: string;
  description: string;
  thumbnailPath: string;
  contentPath?: string | null;
  embedUrl?: string;
  sameAs?: string | string[];
  path: string;
  duration?: string;
  encodingFormat?: string;
  width?: number;
  height?: number;
  keywords?: string[];
  isFamilyFriendly?: boolean;
  uploadDate?: string;
  inLanguage?: string;
}) {
  const pageUrl = canonicalForPath(path);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    ...(id ? { "@id": `${SITE_URL}/#${id}` } : {}),
    name,
    description,
    thumbnailUrl: toAbsoluteUrl(thumbnailPath),
    uploadDate,
    ...(contentPath ? { contentUrl: toAbsoluteUrl(contentPath) } : {}),
    ...(embedUrl ? { embedUrl } : {}),
    ...(sameAs ? { sameAs } : {}),
    ...(duration ? { duration } : {}),
    ...(encodingFormat ? { encodingFormat } : {}),
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    ...(keywords && keywords.length > 0
      ? { keywords: keywords.join(", ") }
      : {}),
    isFamilyFriendly,
    inLanguage,
    creator: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    url: pageUrl,
    ...(embedUrl
      ? {
          potentialAction: {
            "@type": "WatchAction",
            target: embedUrl,
          },
        }
      : {}),
  };
}
