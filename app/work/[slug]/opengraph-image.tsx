import { renderTcuOgImage, OG_SIZE } from "@/lib/og";
import { cases, getCaseBySlug } from "@/content/cases";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  const label = item ? `${item.sector} · Case Study` : "Selected Work";
  const headline = item ? item.brandName : "The Creative Unit Case Study";
  return renderTcuOgImage(label, headline);
}
