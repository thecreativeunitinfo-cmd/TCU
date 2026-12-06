import { renderTcuOgImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage(
    "Creative Divisions",
    "The Creative Unit · Inside TCU · Unfiltered TCU · TCU AI Productions"
  );
}
