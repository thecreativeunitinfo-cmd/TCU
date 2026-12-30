import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.positioning}`,
    short_name: siteConfig.shortName,
    description: `${siteConfig.tagline} Creative, brand management, digital marketing, and production agency in Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana.`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00112c",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
