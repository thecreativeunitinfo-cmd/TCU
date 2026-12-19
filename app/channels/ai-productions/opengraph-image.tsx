import { renderTcuOgImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage(
    "TCU AI Productions",
    "45-Second Marathi Film on Chhatrapati Sambhajinagar & AI Ad Concepts."
  );
}
