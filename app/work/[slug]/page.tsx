import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Clients",
  description:
    "Explore active brand retainers and earlier collaborations by The Creative Unit.",
  path: "/clients",
  noIndex: true,
});

export default function WorkCaseRedirectPage() {
  redirect("/clients");
}
