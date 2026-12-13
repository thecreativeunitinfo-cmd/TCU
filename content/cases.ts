export interface CaseReelItem {
  id: string;
  title: string;
  format: "Reel" | "Carousel" | "Ad Creative" | "Campaign Visual";
  aspect: "9:16" | "4:5";
  posterSrc: string;
  posterAlt: string;
  videoSrc: string | null;
  caption: string;
  isPlaceholder: boolean;
}

export interface CaseStudy {
  slug: string;
  brandSlug: string;
  brandName: string;
  sector: string;
  sectorSlug: string;
  headline: string;
  summary: string;
  approach: string[];
  servicesDelivered: string[];
  coverImage: string;
  coverAlt: string;
  accentColor: string;
  instagramHandle: string;
  instagramUrl: string;
  featuredOnHome?: boolean;
  reels: CaseReelItem[];
}

// 6 full case pages grounded strictly in verified facts from brand-info/05-clients-and-cases.md (no invented metrics or testimonials).
export const cases: CaseStudy[] = [
  {
    slug: "omara-furnishings",
    brandSlug: "omara-furnishings",
    brandName: "OMARA Furnishings",
    sector: "Lifestyle & Retail",
    sectorSlug: "lifestyle-retail",
    headline: "Instagram strategy overhaul for a modern home furnishings showroom.",
    summary:
      "OMARA Furnishings partnered with The Creative Unit to elevate how its upholstery, drapery, and interior collections appear online—moving from ad-hoc product snaps to an editorial showroom feed.",
    approach: [
      "Restructured the Instagram grid around textures, room styling, and tactile material close-ups.",
      "Paired monthly reel production with clean informational carousels guiding homeowners on fabric choices.",
      "Unified visual typography and story cadence across the monthly retainer cycle.",
    ],
    servicesDelivered: [
      "digital-marketing",
      "brand-management",
      "creative-graphic-design",
      "video-content-production",
    ],
    coverImage: "/images/cases/omara-furnishings.jpg",
    coverAlt: "OMARA Furnishings editorial showcase visual",
    accentColor: "#F06522",
    instagramHandle: "@omara_furnishings",
    instagramUrl: "https://www.instagram.com/omara_furnishings/",
    featuredOnHome: true,
    reels: [
      {
        id: "omara-r1",
        title: "Showroom Texture Walkthrough",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/omara-r1.png",
        posterAlt: "OMARA Furnishings showroom reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — replace with exported MP4 loop from @omara_furnishings.",
        isPlaceholder: true,
      },
      {
        id: "omara-r2",
        title: "Fabric & Drapery Styling Guide",
        format: "Carousel",
        aspect: "4:5",
        posterSrc: "/images/cases/omara-r2.png",
        posterAlt: "OMARA Furnishings styling carousel preview",
        videoSrc: null,
        caption: "Placeholder carousel slot — curated room styling frames.",
        isPlaceholder: true,
      },
      {
        id: "omara-r3",
        title: "Living Space Transformation Cut",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/omara-r3.png",
        posterAlt: "OMARA Furnishings living space transformation reel",
        videoSrc: null,
        caption: "Placeholder reel slot — before/after interior detail.",
        isPlaceholder: true,
      },
      {
        id: "omara-r4",
        title: "Seasonal Home Refresh Campaign",
        format: "Campaign Visual",
        aspect: "4:5",
        posterSrc: "/images/cases/omara-r4.png",
        posterAlt: "OMARA Furnishings seasonal campaign visual",
        videoSrc: null,
        caption: "Placeholder campaign visual — seasonal collection launch.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "rajdarbar-menswear",
    brandSlug: "rajdarbar-menswear",
    brandName: "Rajdarbar Menswear",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    headline: "Menswear reels and cohesive brand management across festive & wedding seasons.",
    summary:
      "Rajdarbar Menswear works with TCU on continuous menswear reel production and brand management—spotlighting tailored silhouettes, ethnic ensembles, and showroom styling.",
    approach: [
      "Directed crisp showroom lookbook reels highlighting fit, fabric drape, and occasion styling.",
      "Built consistent monthly shoot days to keep new arrivals moving straight to Instagram.",
      "Aligned Rajdarbar Menswear and sister showcase positioning with clean graphic design.",
    ],
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "brand-management",
      "creative-graphic-design",
    ],
    coverImage: "/images/cases/rajdarbar-menswear.jpg",
    coverAlt: "Rajdarbar Menswear editorial showcase visual",
    accentColor: "#EAD51B",
    instagramHandle: "@rajdarbarmenswear",
    instagramUrl: "https://www.instagram.com/rajdarbarmenswear/",
    featuredOnHome: true,
    reels: [
      {
        id: "rajdarbar-r1",
        title: "Tailored Ethnic Lookbook Reel",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/rajdarbar-r1.png",
        posterAlt: "Rajdarbar Menswear lookbook reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — replace with exported MP4 from @rajdarbarmenswear.",
        isPlaceholder: true,
      },
      {
        id: "rajdarbar-r2",
        title: "Groom & Wedding Edit Showcase",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/rajdarbar-r2.png",
        posterAlt: "Rajdarbar Menswear wedding edit reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — wedding styling showcase.",
        isPlaceholder: true,
      },
      {
        id: "rajdarbar-r3",
        title: "Fabric & Craftsmanship Detail",
        format: "Carousel",
        aspect: "4:5",
        posterSrc: "/images/cases/rajdarbar-r3.png",
        posterAlt: "Rajdarbar Menswear craftsmanship carousel preview",
        videoSrc: null,
        caption: "Placeholder carousel slot — detail shots and typography.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "sajan-sarita-millennium",
    brandSlug: "sajan-sarita-millennium",
    brandName: "Sajan Sarita Millennium",
    sector: "Fashion & Apparel",
    sectorSlug: "fashion-apparel",
    headline: "Showroom storytelling and creator-led festive drops at API Corner.",
    summary:
      "For Sajan Sarita Millennium's flagship fashion showroom at API Corner in Chhatrapati Sambhajinagar, TCU produces high-frequency collection reels, design assets, and local creator features.",
    approach: [
      "Captured on-floor fashion reels showcasing bridal, ethnic, and occasion wear.",
      "Coordinated local creator walk-throughs to drive awareness across Chhatrapati Sambhajinagar shoppers.",
      "Supported seasonal retail moments with crisp graphic posters and story sequences.",
    ],
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "influencer-marketing",
      "creative-graphic-design",
    ],
    coverImage: "/images/cases/sajan-sarita-millennium.jpg",
    coverAlt: "Sajan Sarita Millennium fashion showroom visual",
    accentColor: "#C600EE",
    instagramHandle: "@sajansaritamillennium",
    instagramUrl: "https://www.instagram.com/sajansaritamillennium/",
    featuredOnHome: false,
    reels: [
      {
        id: "ssm-r1",
        title: "API Corner Showroom Walkthrough",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/ssm-r1.png",
        posterAlt: "Sajan Sarita Millennium showroom reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — API Corner flagship floor.",
        isPlaceholder: true,
      },
      {
        id: "ssm-r2",
        title: "Bridal & Festive Drop Reel",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/ssm-r2.png",
        posterAlt: "Sajan Sarita Millennium festive drop reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — occasion wear edit.",
        isPlaceholder: true,
      },
      {
        id: "ssm-r3",
        title: "Creator Styling Feature",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/ssm-r3.png",
        posterAlt: "Sajan Sarita Millennium creator reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — local creator collaboration.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "jaingiri-travels",
    brandSlug: "jaingiri-travels",
    brandName: "Jaingiri Travels",
    sector: "Travel & Experiences",
    sectorSlug: "travel-experiences",
    headline: "Google Ads demand capture for a brand built as a symbol of service and luxury.",
    summary:
      "Jaingiri Travels partners with The Creative Unit to pair search-intent Google Ads with polished digital communication that reflects comfort, reliability, and curated travel.",
    approach: [
      "Structured Google Search campaigns around high-intent regional travel and fleet booking queries.",
      "Designed clean visual creatives reinforcing service standards and luxury positioning.",
      "Aligned enquiry pathways so travellers reach the booking desk without friction.",
    ],
    servicesDelivered: [
      "performance-marketing",
      "digital-marketing",
      "creative-graphic-design",
    ],
    coverImage: "/images/cases/jaingiri-travels.jpg",
    coverAlt: "Jaingiri Travels campaign showcase visual",
    accentColor: "#7DCDCB",
    instagramHandle: "@jaingiritravels",
    instagramUrl: "https://www.instagram.com/jaingiritravels/",
    featuredOnHome: false,
    reels: [
      {
        id: "jaingiri-r1",
        title: "Luxury Fleet & Service Showcase",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/jaingiri-r1.png",
        posterAlt: "Jaingiri Travels fleet reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — fleet and hospitality visual.",
        isPlaceholder: true,
      },
      {
        id: "jaingiri-r2",
        title: "Destination Route Graphics",
        format: "Carousel",
        aspect: "4:5",
        posterSrc: "/images/cases/jaingiri-r2.png",
        posterAlt: "Jaingiri Travels destination carousel preview",
        videoSrc: null,
        caption: "Placeholder carousel slot — curated route highlights.",
        isPlaceholder: true,
      },
      {
        id: "jaingiri-r3",
        title: "Search & Lead Campaign Visual",
        format: "Ad Creative",
        aspect: "4:5",
        posterSrc: "/images/cases/jaingiri-r3.png",
        posterAlt: "Jaingiri Travels ad creative preview",
        videoSrc: null,
        caption: "Placeholder ad creative slot — Google & social lead card.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "tanwanis-kids-fun-zone",
    brandSlug: "tanwanis-kids-fun-zone",
    brandName: "Tanwani's Kids Fun Zone",
    sector: "Entertainment",
    sectorSlug: "entertainment",
    headline: "Multi-location family entertainment content across 7 Hills, Osmanpura & Waluj.",
    summary:
      "Operating across three neighbourhoods in Chhatrapati Sambhajinagar, Tanwani's Kids Fun Zone needed energetic visual storytelling for weekend footfall, birthday events, and parent trust.",
    approach: [
      "Produced fast-paced reels capturing play zones across 7 Hills, Osmanpura, and Waluj.",
      "Activated family creators and city lifestyle stories to spotlight weekend experiences.",
      "Covered birthday celebrations and special events with vertical event reels.",
    ],
    servicesDelivered: [
      "digital-marketing",
      "video-content-production",
      "influencer-marketing",
      "event-wedding-content",
    ],
    coverImage: "/images/cases/tanwanis-kids-fun-zone.jpg",
    coverAlt: "Tanwani's Kids Fun Zone campaign showcase visual",
    accentColor: "#EAD51B",
    instagramHandle: "@kidsfunzone22",
    instagramUrl: "https://www.instagram.com/kidsfunzone22/",
    featuredOnHome: true,
    reels: [
      {
        id: "kidsfun-r1",
        title: "Three-Branch Energy Montage",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/kidsfun-r1.png",
        posterAlt: "Tanwani's Kids Fun Zone branch montage reel",
        videoSrc: null,
        caption: "Placeholder reel slot — 7 Hills, Osmanpura & Waluj highlights.",
        isPlaceholder: true,
      },
      {
        id: "kidsfun-r2",
        title: "Birthday & Event Celebration Edit",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/kidsfun-r2.png",
        posterAlt: "Tanwani's Kids Fun Zone event reel",
        videoSrc: null,
        caption: "Placeholder reel slot — celebration coverage.",
        isPlaceholder: true,
      },
      {
        id: "kidsfun-r3",
        title: "Parent & Family Creator Visit",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/kidsfun-r3.png",
        posterAlt: "Tanwani's Kids Fun Zone creator reel",
        videoSrc: null,
        caption: "Placeholder reel slot — city creator visit.",
        isPlaceholder: true,
      },
    ],
  },
  {
    slug: "nexora-renewables",
    brandSlug: "nexora-renewables",
    brandName: "Nexora Renewables",
    sector: "Renewable Energy",
    sectorSlug: "renewable-energy",
    headline: "Meta lead-generation campaigns and clean-energy education for residential & commercial buyers.",
    summary:
      "Nexora Renewables partnered with TCU to turn technical solar offerings into clear, credible social communication backed by targeted Meta lead-generation ads.",
    approach: [
      "Translated solar installation benefits and project credibility into readable carousel explainers.",
      "Built dedicated Meta lead-generation ad creatives aimed at homeowners and commercial decision-makers.",
      "Aligned visual branding alongside sister entity Nexora Homes for unified brand recall.",
    ],
    servicesDelivered: [
      "performance-marketing",
      "digital-marketing",
      "creative-graphic-design",
      "brand-management",
    ],
    coverImage: "/images/cases/nexora-renewables.jpg",
    coverAlt: "Nexora Renewables clean energy showcase visual",
    accentColor: "#7DCDCB",
    instagramHandle: "@nex.orarenewables",
    instagramUrl: "https://www.instagram.com/nex.orarenewables/",
    featuredOnHome: false,
    reels: [
      {
        id: "nexora-r1",
        title: "Meta Lead-Gen Hook Video",
        format: "Ad Creative",
        aspect: "9:16",
        posterSrc: "/images/cases/nexora-r1.png",
        posterAlt: "Nexora Renewables Meta ad reel preview",
        videoSrc: null,
        caption: "Placeholder reel slot — Meta lead-generation video ad.",
        isPlaceholder: true,
      },
      {
        id: "nexora-r2",
        title: "Clean Energy Explainer Carousel",
        format: "Carousel",
        aspect: "4:5",
        posterSrc: "/images/cases/nexora-r2.png",
        posterAlt: "Nexora Renewables explainer carousel preview",
        videoSrc: null,
        caption: "Placeholder carousel slot — solar clarity cards.",
        isPlaceholder: true,
      },
      {
        id: "nexora-r3",
        title: "Installation Process Spotlight",
        format: "Reel",
        aspect: "9:16",
        posterSrc: "/images/cases/nexora-r3.png",
        posterAlt: "Nexora Renewables installation spotlight reel",
        videoSrc: null,
        caption: "Placeholder reel slot — project site overview.",
        isPlaceholder: true,
      },
    ],
  },
];

import { getServiceBySlug } from "@/content/services";

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug);
}

export function getCasesByService(serviceSlug: string): CaseStudy[] {
  const target = getServiceBySlug(serviceSlug);
  const validSlugs = target
    ? new Set([target.slug, ...(target.legacySlugs ?? [])])
    : new Set([serviceSlug]);
  return cases.filter((item) =>
    item.servicesDelivered.some((delivered) => validSlugs.has(delivered))
  );
}
