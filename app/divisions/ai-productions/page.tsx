import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TCU AI Productions",
  description:
    "TCU AI Productions — 45-second Marathi historical film & AI visuals.",
  path: "/channels/ai-productions",
  noIndex: true,
});

export default function DivisionsAiRedirectPage() {
  redirect("/channels/ai-productions");
}
