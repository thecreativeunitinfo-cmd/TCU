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

// Channels & Instagram accounts live in the About page; redirect cleanly.
export default function ChannelsRedirectPage() {
  redirect("/about#channels");
}
