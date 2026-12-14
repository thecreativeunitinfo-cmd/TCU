import { renderTcuOgImage, OG_SIZE } from "@/lib/og";
import { getAllServiceSlugParams, getServiceBySlug } from "@/content/services";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllServiceSlugParams();
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const label = service ? `Service ${service.number}` : "Services 2026";
  const headline = service ? service.title : "The Creative Unit Services";
  return renderTcuOgImage(label, headline);
}
