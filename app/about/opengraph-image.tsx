import { renderTcuOgImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage(
    "About TCU",
    "A strategic growth partner for retail & ambitious brands."
  );
}
