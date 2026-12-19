import { getServiceBySlug } from "@/content/services";

export type BrandStatus = "active" | "past";

export interface BrandItem {
  slug: string;
  name: string;
  sector: string;
  sectorSlug: string;
  instagramHandle: string | null;
  instagramUrl: string | null;
  note: string;
  servicesDelivered: string[];
  hasFullCase: boolean;
  status: BrandStatus;
}

export interface SectorSummary {
  slug: string;
  name: string;
  count: number;
}

// Public rule: Client names appear as TEXT ONLY. No client logo fields are permitted here.
export const brands: BrandItem[] = [
  // Active client retainers
  {
    slug: "nexora-homes",
    name: "Nexora Homes",
    sector: "Real Estate",
    sectorSlug: "real-estate",
    instagramHandle: "@nex.orahomes",
    instagramUrl: "https://www.instagram.com/nex.orahomes/",
    note: "Residential real estate brand presence, project walkthrough reels, and buyer communication.",
    servicesDelivered: [
      "digital-marketing",
      "performance-marketing",
      "creative-graphic-design",
    ],
    hasFullCase: false,
    status: "active",
  },
  {
    slug: "nexora-renewables",
    name: "Nexora Renewables",
    sector: "Renewable Energy",
    sectorSlug: "renewable-energy",
    instagramHandle: "@nex.orarenewables",
    instagramUrl: "https://www.instagram.com/nex.orarenewables/",
    note: "Renewable energy & solar lead generation driven by Meta Ads and educational carousels.",
    servicesDelivered: [
      "performance-marketing",
      "digital-marketing",
      "creative-graphic-design",
      "brand-management",
    ],
    hasFullCase: true,
    status: "active",
  },
  {
    slug: "woodzone",
    name: "Woodzone",
    sector: "Lifestyle & Retail",
    sectorSlug: "lifestyle-retail",
    instagramHandle: "@_wood_zone",
    instagramUrl: "https://www.instagram.com/_wood_zone/",
    note: "Furniture and interior craftsmanship highlighted through product reels and showroom stories.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "creative-graphic-design",
    ],
    hasFullCase: false,
    status: "active",
  },
  {
    slug: "brain-booster",
    name: "Brain Booster",
    sector: "Education",
    sectorSlug: "education",
    instagramHandle: "@rightbrainbooster",
    instagramUrl: "https://www.instagram.com/rightbrainbooster/",
    note: "Education brand focused on building a strong foundation through parent-focused creatives.",
    servicesDelivered: ["digital-marketing", "creative-graphic-design"],
    hasFullCase: false,
    status: "active",
  },
  {
    slug: "nisha-group",
    name: "Nisha Group",
    sector: "Real Estate",
    sectorSlug: "real-estate",
    instagramHandle: "@nisha.group.official",
    instagramUrl: "https://www.instagram.com/nisha.group.official/",
    note: "Real estate brand communications and visual project updates.",
    servicesDelivered: [
      "digital-marketing",
      "creative-graphic-design",
      "brand-management",
    ],
    hasFullCase: false,
    status: "active",
  },
  {
    slug: "jaingiri-travels",
    name: "Jaingiri Travels",
    sector: "Travel & Experiences",
    sectorSlug: "travel-experiences",
    instagramHandle: "@jaingiritravels",
    instagramUrl: "https://www.instagram.com/jaingiritravels/",
    note: "Symbol of service and luxury; Google Ads lead generation paired with digital brand presence.",
    servicesDelivered: [
      "performance-marketing",
      "digital-marketing",
      "creative-graphic-design",
    ],
    hasFullCase: true,
    status: "active",
  },
  {
    slug: "tanwanis-kids-fun-zone",
    name: "Tanwani's Kids Fun Zone",
    sector: "Entertainment",
    sectorSlug: "entertainment",
    instagramHandle: "@kidsfunzone22",
    instagramUrl: "https://www.instagram.com/kidsfunzone22/",
    note: "Multi-location kids entertainment across 7 Hills, Osmanpura, and Waluj.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "influencer-marketing",
      "event-wedding-content",
    ],
    hasFullCase: true,
    status: "active",
  },
  {
    slug: "shubhangi-shoppee",
    name: "Shubhangi Shoppee",
    sector: "Lifestyle & Retail",
    sectorSlug: "lifestyle-retail",
    instagramHandle: null,
    instagramUrl: null,
    note: "Retail storefront presence, creative campaigns, and digital brand support.",
    servicesDelivered: [
      "digital-marketing",
      "creative-graphic-design",
      "brand-management",
    ],
    hasFullCase: false,
    status: "active",
  },
  {
    slug: "omara-furnishings",
    name: "OMARA Furnishings",
    sector: "Lifestyle & Retail",
    sectorSlug: "lifestyle-retail",
    instagramHandle: "@omara_furnishings",
    instagramUrl: "https://www.instagram.com/omara_furnishings/",
    note: "Home furnishings brand; full Instagram strategy overhaul and editorial product storytelling.",
    servicesDelivered: [
      "digital-marketing",
      "brand-management",
      "creative-graphic-design",
      "video-content-production",
    ],
    hasFullCase: true,
    status: "active",
  },

  // Earlier brand collaborations
  {
    slug: "rajdarbar-menswear",
    name: "Rajdarbar Menswear",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@rajdarbarmenswear",
    instagramUrl: "https://www.instagram.com/rajdarbarmenswear/",
    note: "Menswear showroom reels, festive collection showcases, and brand management.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "brand-management",
      "creative-graphic-design",
    ],
    hasFullCase: true,
    status: "past",
  },
  {
    slug: "rajdarbar-next-menswear",
    name: "Rajdarbar Next Menswear",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@rajdarbarnextmenswear",
    instagramUrl: "https://www.instagram.com/rajdarbarnextmenswear/",
    note: "Contemporary menswear line managed with showroom reels and seasonal launches.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "brand-management",
    ],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "sajan-sarita-millennium",
    name: "Sajan Sarita Millennium",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@sajansaritamillennium",
    instagramUrl: "https://www.instagram.com/sajansaritamillennium/",
    note: "Fashion showroom at API Corner; festive and wedding ethnic wear production & creator campaigns.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "influencer-marketing",
      "creative-graphic-design",
    ],
    hasFullCase: true,
    status: "past",
  },
  {
    slug: "baba-textiles",
    name: "Baba Textiles",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@babatextilesofficial",
    instagramUrl: "https://www.instagram.com/babatextilesofficial/",
    note: "Textile & apparel retail storytelling across reels and catalogue graphics.",
    servicesDelivered: ["digital-marketing", "creative-graphic-design"],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "toontoon-trampoline-park",
    name: "ToonToon Trampoline Park",
    sector: "Entertainment",
    sectorSlug: "entertainment",
    instagramHandle: "@toontoontrampoline_csn",
    instagramUrl: "https://www.instagram.com/toontoontrampoline_csn/",
    note: "High-energy trampoline park reels and family outing campaigns in Chhatrapati Sambhajinagar.",
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "influencer-marketing",
    ],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "sai-kids-wear",
    name: "Sai Kids Wear",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@saikids.wear",
    instagramUrl: "https://www.instagram.com/saikids.wear/",
    note: "Kids fashion retail reels, seasonal collections, and festive store visuals.",
    servicesDelivered: ["digital-marketing", "video-content-production"],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "rajwadi-fashion",
    name: "Rajwadi Fashion",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@rajwadi.fashion",
    instagramUrl: "https://www.instagram.com/rajwadi.fashion/",
    note: "Retail fashion storytelling and collection carousels.",
    servicesDelivered: ["digital-marketing", "creative-graphic-design"],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "rajwadi-fashion-mall",
    name: "Rajwadi Fashion Mall",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    instagramHandle: "@rajwadifashionmall",
    instagramUrl: "https://www.instagram.com/rajwadifashionmall/",
    note: "Large-format apparel mall campaigns and festive shopping reels.",
    servicesDelivered: ["digital-marketing", "video-content-production"],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "kalasagar",
    name: "Kalasagar",
    sector: "Entertainment",
    sectorSlug: "entertainment",
    instagramHandle: "@kalasagar.official",
    instagramUrl: "https://www.instagram.com/kalasagar.official/",
    note: "Ultimate entertainment—elegance, energy, and event visual storytelling.",
    servicesDelivered: [
      "digital-marketing",
      "event-wedding-content",
      "video-content-production",
    ],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "dr-gangwals-homeocare",
    name: "Dr. Gangwal's Homeocare",
    sector: "Healthcare",
    sectorSlug: "healthcare",
    instagramHandle: "@dr._gangwals_homeocare",
    instagramUrl: "https://www.instagram.com/dr._gangwals_homeocare/",
    note: "Homeopathic healthcare education, patient-friendly reels, and clinic trust building.",
    servicesDelivered: [
      "digital-marketing",
      "creative-graphic-design",
      "video-content-production",
    ],
    hasFullCase: false,
    status: "past",
  },
  {
    slug: "balle-balle-tandoori-biryani",
    name: "Balle Balle Tandoori & Biryani",
    sector: "Food & Hospitality",
    sectorSlug: "food-hospitality",
    instagramHandle: null,
    instagramUrl: null,
    note: "Launch strategy, brand positioning, and hospitality launch visuals.",
    servicesDelivered: [
      "brand-management",
      "digital-marketing",
      "creative-graphic-design",
    ],
    hasFullCase: false,
    status: "past",
  },
];

export function getActiveBrands(): BrandItem[] {
  return brands.filter((brand) => brand.status === "active");
}

export function getPastBrands(): BrandItem[] {
  return brands.filter((brand) => brand.status === "past");
}

export function getBrandsByService(serviceSlug: string): BrandItem[] {
  const target = getServiceBySlug(serviceSlug);
  const validSlugs = target
    ? new Set([target.slug, ...(target.legacySlugs ?? [])])
    : new Set([serviceSlug]);
  return brands.filter((brand) =>
    brand.servicesDelivered.some((delivered) => validSlugs.has(delivered))
  );
}

export function getSectorsFromBrands(): SectorSummary[] {
  const map = new Map<string, SectorSummary>();
  for (const brand of brands) {
    const existing = map.get(brand.sectorSlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(brand.sectorSlug, {
        slug: brand.sectorSlug,
        name: brand.sector,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
}

export function getBrandsGroupedBySector(): Array<{
  sector: string;
  sectorSlug: string;
  items: BrandItem[];
}> {
  const map = new Map<
    string,
    { sector: string; sectorSlug: string; items: BrandItem[] }
  >();
  for (const brand of brands) {
    const existing = map.get(brand.sectorSlug);
    if (existing) {
      existing.items.push(brand);
    } else {
      map.set(brand.sectorSlug, {
        sector: brand.sector,
        sectorSlug: brand.sectorSlug,
        items: [brand],
      });
    }
  }
  return Array.from(map.values());
}
