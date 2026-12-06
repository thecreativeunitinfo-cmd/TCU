import { renderTcuOgImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage(
    "Contact Studio",
    "Start a brand, production, or performance marketing conversation."
  );
}
