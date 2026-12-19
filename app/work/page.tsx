import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Clients",
  description:
    "Explore active brand retainers and past creative collaborations by The Creative Unit.",
  path: "/clients",
  noIndex: true,
});

// Work and Clients are combined into /clients.
export default function WorkRedirectPage() {
  redirect("/clients");
}
