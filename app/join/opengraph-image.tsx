import { renderTcuOgImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderTcuOgImage(
    "Join The Unit",
    "Collaborate with TCU across Chhatrapati Sambhajinagar, Pune, Mumbai & Nashik."
  );
}
