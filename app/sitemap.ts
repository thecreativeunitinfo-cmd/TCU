import type { MetadataRoute } from "next";
import { SITE_URL, siteConfig } from "@/content/site";
import { services } from "@/content/services";

const ROUTE_IMAGES: Record<string, string[]> = {
  "": [
    `${SITE_URL}${siteConfig.hero.heroImageSrc}`,
    `${SITE_URL}${siteConfig.showreel.posterSrc}`,
  ],
  "/about": [
    `${SITE_URL}/images/about/studio-chhatrapati-sambhajinagar.jpg`,
    `${SITE_URL}${siteConfig.about.teamImageSrc}`,
    `${SITE_URL}${siteConfig.founder.imageSrc}`,
    `${SITE_URL}/images/divisions/unfiltered-tcu.jpg`,
  ],
  "/channels/ai-productions": [
    `${SITE_URL}/images/showreel/ai-productions-sambhajinagar.jpg`,
  ],
  "/join": [`${SITE_URL}/images/join/crew-collaboration.jpg`],
  "/contact": [`${SITE_URL}${siteConfig.contact.studioImageSrc}`],
};

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const HOME_VIDEOS: MetadataRoute.Sitemap[number]["videos"] = siteConfig.showreel
  .videoSrc
  ? [
      {
        title: escapeXml(siteConfig.showreel.title),
        thumbnail_loc: `${SITE_URL}${siteConfig.showreel.posterSrc}`,
        description: escapeXml(siteConfig.showreel.description),
        content_loc: `${SITE_URL}${siteConfig.showreel.videoSrc}`,
        player_loc: siteConfig.showreel.youtubeId
          ? `https://www.youtube.com/embed/${siteConfig.showreel.youtubeId}`
          : siteConfig.showreel.youtubeUrl,
        duration: siteConfig.showreel.durationSeconds,
        publication_date: siteConfig.showreel.uploadDate,
        family_friendly: "yes",
        uploader: {
          info: SITE_URL,
          content: escapeXml(siteConfig.name),
        },
        tag: escapeXml(siteConfig.showreel.keywords.join(", ")),
      },
    ]
  : undefined;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/clients",
    "/channels/ai-productions",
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
    ...(route === "" ? { videos: HOME_VIDEOS } : {}),
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...serviceEntries];
}
