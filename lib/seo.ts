import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/content/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImagePath?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImagePath,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle =
    path === "/"
      ? `${siteConfig.name} — ${siteConfig.positioning}`
      : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      ...(ogImagePath ? { images: [{ url: ogImagePath, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
