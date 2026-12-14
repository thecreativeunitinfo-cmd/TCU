import type { MetadataRoute } from "next";
import { SITE_URL, siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { cases } from "@/content/cases";

const ROUTE_IMAGES: Record<string, string[]> = {
  "": [
    `${SITE_URL}${siteConfig.hero.heroImageSrc}`,
    `${SITE_URL}${siteConfig.showreel.posterSrc}`,
  ],
  "/about": [`${SITE_URL}/images/about/studio-chhatrapati-sambhajinagar.jpg`],
  "/divisions": [`${SITE_URL}/images/divisions/unfiltered-tcu.jpg`],
  "/divisions/ai-productions": [
    `${SITE_URL}/images/showreel/ai-productions-sambhajinagar.jpg`,
  ],
  "/join": [`${SITE_URL}/images/join/crew-collaboration.jpg`],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/work",
    "/clients",
    "/divisions",
    "/divisions/ai-productions",
    "/join",
    "/contact",
    "/privacy",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
    ...(ROUTE_IMAGES[route] ? { images: ROUTE_IMAGES[route] } : {}),
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const caseEntries: MetadataRoute.Sitemap = cases.map((item) => ({
    url: `${SITE_URL}/work/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [`${SITE_URL}${item.coverImage}`],
  }));

  return [...staticEntries, ...serviceEntries, ...caseEntries];
}
