export interface CollaboratorRole {
  slug: string;
  number: string;
  title: string;
  description: string;
  accentColor: string;
}

export interface OnboardingStep {
  step: string;
  title: string;
  description: string;
}

export const collaboratorRoles: CollaboratorRole[] = [
  {
    slug: "influencers",
    number: "01",
    title: "Influencers",
    description:
      "Established regional voices across lifestyle, fashion, food, and city culture ready for structured brand campaigns.",
    accentColor: "#F06522",
  },
  {
    slug: "micro-influencers",
    number: "02",
    title: "Micro-influencers",
    description:
      "High-trust neighbourhood creators in Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana driving local discovery.",
    accentColor: "#EE00AE",
  },
  {
    slug: "photographers",
    number: "03",
    title: "Photographers",
    description:
      "Product, fashion, interior, food, and event photographers who obsess over light, composition, and texture.",
    accentColor: "#7DCDCB",
  },
  {
    slug: "videographers",
    number: "04",
    title: "Videographers",
    description:
      "Camera operators and DOPs fluent in vertical reels, commercial lighting, gimbals, and fast-moving showroom shoots.",
    accentColor: "#EAD51B",
  },
  {
    slug: "video-editors",
    number: "05",
    title: "Video editors",
    description:
      "Paced reel cutters, sound designers, colorists, and motion editors who understand retention in the first two seconds.",
    accentColor: "#C600EE",
  },
  {
    slug: "graphic-designers",
    number: "06",
    title: "Graphic designers",
    description:
      "Typography-led designers for Instagram carousels, ad creatives, print layouts, and campaign key visuals.",
    accentColor: "#F06522",
  },
  {
    slug: "website-designers-developers",
    number: "07",
    title: "Website designers & developers",
    description:
      "Frontend builders and full-stack developers crafting fast landing pages, web apps, and interactive brand experiences.",
    accentColor: "#7DCDCB",
  },
  {
    slug: "other-creative-skills",
    number: "08",
    title: "Other creative skills",
    description:
      "On-camera anchors, models, Marathi & English scriptwriters, wardrobe stylists, and make-up artists.",
    accentColor: "#EAD51B",
  },
];

export const collaboratorProcess: OnboardingStep[] = [
  {
    step: "Step 01",
    title: "Share your craft & portfolio",
    description:
      "Submit your primary role, base city, availability, and links to reels, Behance, Drive, or GitHub.",
  },
  {
    step: "Step 02",
    title: "Roster verification",
    description:
      "Our production and HR leads review your work style and match it to upcoming shoots and client retainers.",
  },
  {
    step: "Step 03",
    title: "Get briefed on live projects",
    description:
      "When a campaign fits your city and skill set, we reach out directly on WhatsApp with clear briefs and timelines.",
  },
];

export const availabilityOptions = [
  "Project-based / Freelance",
  "Weekends & Shoot Days",
  "Part-time Retainer Support",
  "Full-time / Long-term Collaboration",
] as const;
