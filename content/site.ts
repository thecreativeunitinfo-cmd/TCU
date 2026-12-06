export interface NavItem {
  label: string;
  href: string;
}

export interface CreativeStep {
  number: string;
  title: string;
  color: string;
  description: string;
}

export interface HeroTile {
  id: string;
  src: string;
  alt: string;
  caption: string;
  accentColor: string;
}

export interface Pillar {
  number: string;
  title: string;
  description: string;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://thecreativeunit.net.in";
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "The Creative Unit",
  shortName: "TCU",
  founded: "2026-01-01",
  logoPath: "/assets/logo/tcu.png",
  logoAlt: "The Creative Unit (TCU) official logo",
  positioning: "Creative | Brand Management | Digital Marketing | Production",
  tagline: "We don't just create content. We create brand experiences.",
  vision:
    "To be a strategic growth partner for local retail and emerging businesses, not just a reel-making agency.",
  founder: {
    name: "Shubham S. Toke",
    title: "Founder & Head of Operations",
    fullAttribution: "Shubham S. Toke, Founder & Head of Operations",
    bio: "Shubham leads agency strategy, brand partnerships, digital marketing, and AI creative experimentation at The Creative Unit across Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, and Nashik.",
    focusAreas: [
      "Creative entrepreneurship",
      "Digital marketing",
      "Brand management",
      "AI-powered creativity",
      "Campaign development",
      "Content production",
      "Brand collaborations",
    ],
  },
  contact: {
    phoneDisplay: "+91 77097 75505",
    phoneHref: "tel:+917709775505",
    whatsappNumber: "917709775505",
    whatsappUrl: "https://wa.me/917709775505",
    email: "thecreativeunit.info@gmail.com",
    emailHref: "mailto:thecreativeunit.info@gmail.com",
    // TODO(decision): Confirm exact street/building address and Google Maps Place ID to match Google Business Profile.
    officeAddress:
      "The Creative Unit Studio, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001, India",
    officeCity: "Chhatrapati Sambhajinagar",
    officeLegacyCity: "Aurangabad",
    officeRegion: "Maharashtra",
    // TODO(decision): Confirm exact studio opening hours shown on Google Business Profile.
    officeHours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
    // TODO(decision): Replace with exact Google Business Profile share link once verification completes.
    googleBusinessProfileUrl:
      "https://www.google.com/maps/search/?api=1&query=Chhatrapati+Sambhajinagar+Maharashtra",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Chhatrapati+Sambhajinagar,Maharashtra&output=embed",
    citiesServed: [
      "Chhatrapati Sambhajinagar",
      "Pune",
      "Mumbai",
      "Nashik",
    ],
    localSeoAreas: [
      "Chhatrapati Sambhajinagar",
      "Aurangabad",
      "Pune",
      "Mumbai",
      "Nashik",
    ],
  },
  socials: {
    instagramMain: {
      label: "Instagram (@thecreativeunit.in)",
      handle: "@thecreativeunit.in",
      url: "https://www.instagram.com/thecreativeunit.in/",
    },
    instagramInside: {
      label: "Inside TCU (@inside.tcu)",
      handle: "@inside.tcu",
      url: "https://www.instagram.com/inside.tcu/",
    },
    instagramUnfiltered: {
      label: "Unfiltered TCU (@unfiltered.tcu)",
      handle: "@unfiltered.tcu",
      url: "https://www.instagram.com/unfiltered.tcu/",
    },
    facebook: {
      label: "Facebook",
      handle: "The Creative Unit",
      url: "https://www.facebook.com/profile.php?id=61593372303836",
    },
    youtube: {
      label: "YouTube (@Thecreativeunit.In01)",
      handle: "@Thecreativeunit.In01",
      url: "https://www.youtube.com/@Thecreativeunit.In01",
    },
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Clients", href: "/clients" },
    { label: "Divisions", href: "/divisions" },
    { label: "Join", href: "/join" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Chhatrapati Sambhajinagar (Aurangabad) · Pune · Mumbai · Nashik",
    headlineLine1: "We don't just create content.",
    headlineAccent: "We create brand experiences.",
    intro:
      "The Creative Unit is an independent creative, brand management, digital marketing, and production studio partnering with retail, lifestyle, fashion, real estate, and hospitality brands across Maharashtra.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore our work", href: "/work" },
    montage: [
      {
        id: "hero-1",
        src: "/images/hero/visual-01.png",
        alt: "Editorial studio product lighting study — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#F06522",
      },
      {
        id: "hero-2",
        src: "/images/hero/visual-02.png",
        alt: "Architectural campaign frame — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#FF0000",
      },
      {
        id: "hero-3",
        src: "/images/hero/visual-03.png",
        alt: "Fashion menswear silhouette composition — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#7DCDCB",
      },
      {
        id: "hero-4",
        src: "/images/hero/visual-04.png",
        alt: "Hospitality atmosphere frame — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#EAD51B",
      },
      {
        id: "hero-5",
        src: "/images/hero/visual-05.png",
        alt: "Chhatrapati Sambhajinagar heritage mood — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#C600EE",
      },
      {
        id: "hero-6",
        src: "/images/hero/visual-06.png",
        alt: "Clean energy conceptual frame — AI visual by TCU",
        caption: "AI visual by TCU",
        accentColor: "#002157",
      },
    ] satisfies HeroTile[],
  },
  showreel: {
    eyebrow: "Agency Showreel",
    title: "Production built for retention & recall.",
    description:
      "From on-location shoots in Chhatrapati Sambhajinagar and Pune to full-funnel Meta and Google campaigns, every frame is built around a commercial objective.",
    // TODO(decision): Replace placeholder poster/video URL once the compiled agency showreel MP4 or YouTube URL is finalized.
    posterSrc: "/images/showreel/agency-showreel-poster.png",
    posterAlt: "The Creative Unit agency showreel preview frame",
    videoSrc: null as string | null,
    youtubeId: null as string | null,
    durationLabel: "Showreel slot ready · Placeholder preview",
  },
  steps: [
    {
      number: "01",
      title: "Discover",
      color: "#C600EE",
      description:
        "Audit the brand, showroom experience, customer journey, and commercial objectives before writing a single script.",
    },
    {
      number: "02",
      title: "Strategise",
      color: "#EAD51B",
      description:
        "Build the monthly content calendar, reel hooks, ad angles, and shoot schedule aligned to your city and buyer.",
    },
    {
      number: "03",
      title: "Create",
      color: "#7DCDCB",
      description:
        "Design graphics, direct studio and on-location shoots, edit short-form films, and craft AI-powered brand visuals.",
    },
    {
      number: "04",
      title: "Amplify",
      color: "#FF0000",
      description:
        "Publish across Instagram, Facebook, and YouTube while running Meta and Google Ads plus local creator collaborations.",
    },
    {
      number: "05",
      title: "Evolve",
      color: "#F06522",
      description:
        "Review enquiry quality, watch retention, and campaign feedback every monthly cycle to sharpen the next round.",
    },
  ] satisfies CreativeStep[],
  about: {
    eyebrow: "About The Creative Unit",
    headline: "A strategic growth partner, not just a reel-making agency.",
    lead: "Founded in Chhatrapati Sambhajinagar (Aurangabad), The Creative Unit bridges brand strategy, studio-grade production, paid media, and AI experimentation for ambitious local and regional businesses.",
    philosophy: [
      "Most brands don't suffer from a shortage of posts—they suffer from disconnected content that looks identical to every competitor on the feed.",
      "We operate as an embedded creative and marketing unit. From scripting and shooting on your showroom floor to managing Instagram, Facebook, YouTube, Meta Ads, and Google Ads, every deliverable works as one cohesive brand experience.",
    ],
    pillars: [
      {
        number: "01",
        title: "Strategy before cameras roll",
        description:
          "Every reel, carousel, and ad set starts with positioning, audience context, and a clear business outcome.",
      },
      {
        number: "02",
        title: "End-to-end monthly execution",
        description:
          "Scripting, cinematography, graphic design, publishing, and performance ads handled under one roof without agency handoff friction.",
      },
      {
        number: "03",
        title: "Craft meets AI velocity",
        description:
          "Traditional storytelling paired with TCU AI Productions for visual concepts, regional narration, and high-impact campaign hooks.",
      },
    ] satisfies Pillar[],
    officeImageSrc: "/images/about/studio-chhatrapati-sambhajinagar.png",
    officeImageAlt:
      "The Creative Unit studio presence in Chhatrapati Sambhajinagar (Aurangabad)",
    officeCaption:
      "Visit-ready studio in Chhatrapati Sambhajinagar (Aurangabad), serving clients across Pune, Mumbai, and Nashik.",
  },
  homeCta: {
    eyebrow: "Start a Conversation",
    headline: "Ready to build a brand experience people remember?",
    description:
      "Tell us what you are launching or scaling. Every enquiry is logged cleanly and opens straight into WhatsApp with our team.",
  },
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "December 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit a project enquiry or collaborator registration form on this website, we collect the contact and project details you voluntarily provide—such as your name, phone/WhatsApp number, optional email address, city, service of interest, project brief, creative role, portfolio link, and availability.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "Your submission is recorded in our internal Google Sheets tracker via a secure n8n webhook solely so The Creative Unit team can respond to your project enquiry or evaluate your collaborator application. We do not sell, rent, or trade your details to third parties.",
      },
      {
        heading: "3. Analytics & Advertising Pixels",
        body: "Where enabled in production, we use Google Analytics 4 (GA4) and the Meta Pixel to measure page visits and key conversion actions such as form submissions, WhatsApp clicks, and phone clicks. You can block cookies or tracking scripts through your browser settings at any time.",
      },
      {
        heading: "4. Data Retention & Deletion Requests",
        body: "We retain enquiry and collaborator records only for as long as needed to communicate about active projects or network opportunities. To update or permanently delete your submitted information, email thecreativeunit.info@gmail.com or message +91 77097 75505 on WhatsApp.",
      },
    ],
  },
} as const;
