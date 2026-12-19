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

// Channels & Instagram accounts live inside the About page; open About at top without auto-scrolling.
export default function ChannelsRedirectPage() {
  redirect("/about");
}
