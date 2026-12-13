export interface DivisionItem {
  slug: string;
  name: string;
  handle: string;
  platform: string;
  url: string;
  internalHref?: string;
  accentColor: string;
  tagline: string;
  description: string;
  highlights: string[];
  coverImage: string;
  coverAlt: string;
  coverBadge?: string;
}

export const divisions: DivisionItem[] = [
  {
    slug: "the-creative-unit",
    name: "The Creative Unit",
    handle: "@thecreativeunit.in",
    platform: "Instagram",
    url: "https://www.instagram.com/thecreativeunit.in/",
    accentColor: "#F06522",
    tagline: "Core Agency & Brand Campaigns",
    coverImage: "/images/showreel/agency-showreel-poster.jpg",
    coverAlt: "The Creative Unit flagship studio campaign production set",
    description:
      "The primary agency showcase featuring client campaigns, brand launches, creative direction, and strategic work across Maharashtra.",
    highlights: [
      "Monthly brand retainers & visual direction",
      "Commercial reels & product storytelling",
      "Campaign key visuals & brand experiences",
    ],
  },
  {
    slug: "inside-tcu",
    name: "Inside TCU",
    handle: "@inside.tcu",
    platform: "Instagram",
    url: "https://www.instagram.com/inside.tcu/",
    accentColor: "#EAD51B",
    tagline: "Behind the Scenes & Studio Culture",
    coverImage: "/images/about/studio-chhatrapati-sambhajinagar.jpg",
    coverAlt: "Behind the scenes inside The Creative Unit studio in Chhatrapati Sambhajinagar",
    description:
      "An unfiltered window into shoot days, editing desks, creative brainstorms, and how the TCU production crew brings concepts to life.",
    highlights: [
      "On-location BTS from Chhatrapati Sambhajinagar & Pune shoots",
      "Studio workflows & crew energy",
      "Process breakdowns & creative culture",
    ],
  },
  {
    slug: "unfiltered-tcu",
    name: "Unfiltered TCU",
    handle: "@unfiltered.tcu",
    platform: "Instagram",
    url: "https://www.instagram.com/unfiltered.tcu/",
    accentColor: "#C600EE",
    tagline: "City Culture, Events, Weddings & Creators",
    coverImage: "/images/divisions/unfiltered-tcu.jpg",
    coverAlt: "Unfiltered TCU city culture and showroom launch storytelling",
    description:
      "Capturing city culture, lifestyle moments, event & wedding vertical coverage, and creator-led storytelling across local neighbourhoods.",
    highlights: [
      "City culture & local lifestyle features",
      "Wedding & live event vertical content",
      "Creator & influencer collaborations",
    ],
  },
  {
    slug: "ai-productions",
    name: "TCU AI Productions",
    handle: "YouTube @Thecreativeunit.In01",
    platform: "YouTube & AI Film Studio",
    url: "https://www.youtube.com/@Thecreativeunit.In01",
    internalHref: "/divisions/ai-productions",
    accentColor: "#7DCDCB",
    tagline: "AI Films, Speculative Ad Concepts & Visual Worlds",
    coverImage: "/images/showreel/ai-productions-sambhajinagar.jpg",
    coverAlt: "TCU AI Productions Marathi historical film still — AI visual by TCU",
    coverBadge: "AI visual by TCU",
    description:
      "Our dedicated AI film and visual production unit—home to the 45-second Marathi historical film on Chhatrapati Sambhajinagar crafted with Higgsfield.",
    highlights: [
      "45-second Marathi historical film on Chhatrapati Sambhajinagar",
      "AI-generated brand ad concepts & visual films",
      "Transparently labelled: AI visual by TCU",
    ],
  },
];

export const aiProductionsDetail = {
  eyebrow: "Division 04 · TCU AI Productions",
  headline: "Cinema-scale imagination without traditional set limits.",
  lead: "TCU AI Productions explores how generative video, sound design, and Marathi-first cultural storytelling can create memorable brand films and speculative ad concepts for regional and national brands.",
  badgeLabel: "AI visual by TCU",
  showreel: {
    title: "Chhatrapati Sambhajinagar — 45-Second Marathi Historical Film",
    subtitle:
      "Crafted with Higgsfield and Marathi voice narration by TCU AI Productions.",
    posterSrc: "/images/showreel/ai-productions-sambhajinagar.jpg",
    posterAlt:
      "45-second Marathi film on Chhatrapati Sambhajinagar — AI visual by TCU",
    // TODO(decision): Add final hosted MP4 path or YouTube video ID for the 45-second Marathi film.
    videoSrc: null as string | null,
    youtubeId: null as string | null,
    durationLabel: "00:45 · Marathi Narration · Higgsfield",
  },
  capabilities: [
    {
      title: "AI Brand & Heritage Films",
      description:
        "Narrative short films blending regional heritage, voiceover in Marathi or English, and cinematic AI cinematography.",
      accentColor: "#7DCDCB",
    },
    {
      title: "AI Ad Concepts & Commercial Hooks",
      description:
        "High-impact commercial concepts, surreal product environments, and scroll-stopping hooks for Meta and YouTube campaigns.",
      accentColor: "#F06522",
    },
    {
      title: "AI Visual Systems & Key Art",
      description:
        "Editorial campaign imagery, moodboards, and launch visuals—always crediting AI visual by TCU.",
      accentColor: "#C600EE",
    },
  ],
};
