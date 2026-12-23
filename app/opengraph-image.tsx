import { renderTcuOgImage, OG_SIZE } from "@/lib/og";
import { siteConfig } from "@/content/site";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage("Brand & Growth Studio", siteConfig.tagline);
}
