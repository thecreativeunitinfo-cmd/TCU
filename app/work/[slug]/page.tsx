import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";
import { cases } from "@/content/cases";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildPageMetadata({
    title: "Clients",
    description:
      "Explore client brands and creative work by The Creative Unit.",
    path: `/work/${slug}`,
    noIndex: true,
  });
}

// Case studies are currently hidden; redirect direct links to /clients.
export default function HiddenCaseRedirectPage() {
  redirect("/clients");
}
