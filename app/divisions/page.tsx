import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Channels & Instagram Accounts",
  description:
    "Follow The Creative Unit across dedicated Instagram accounts and YouTube.",
  path: "/about",
  noIndex: true,
});

// Redirect legacy /divisions URLs to the Channels section on /about.
export default function DivisionsRedirectPage() {
  redirect("/about#channels");
}
