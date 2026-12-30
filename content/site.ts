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

export interface Pillar {
  number: string;
  title: string;
  description: string;
}

export interface TeamPod {
  title: string;
  focus: string;
  accent: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://thecreativeunit.in";
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "The Creative Unit",
  shortName: "TCU",
  founded: "2026-01-01",
  logoPath: "/assets/logo/tcu-logo-light.png",
  logoDarkPath: "/assets/logo/tcu-logo-dark.png",
  logoAlt: "The Creative Unit (TCU) official logo",
  positioning: "Creative | Brand Management | Digital Marketing | Production",
  tagline: "The unit behind your brand.",
  vision:
    "A strategic growth partner for local retail businesses, not just a reel-making agency.",
  founder: {
    name: "Shubham S. Toke",
    alternateName: "Shubham Toke",
    title: "Founder & Head of Operations",
    fullAttribution: "Shubham S. Toke, Founder & Head of Operations",
    imageSrc: "/images/about/founder-shubham-toke.jpg",
    imageAlt:
      "Shubham S. Toke (Shubham Toke), Founder and Head of Operations at The Creative Unit in Chhatrapati Sambhajinagar",
    bio: "Shubham leads agency strategy, brand partnerships, digital marketing, and AI creative experimentation at The Creative Unit across Chhatrapati Sambhajinagar (Aurangabad), Pune, Mumbai, Nashik, Jalgaon, and Buldhana.",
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
  developer: {
    name: "Yash Ghodele",
    role: "Website Developer",
    portfolioUrl: "https://yash-ghodele.pages.dev/",
  },
  contact: {
    phoneDisplay: "+91 77097 75505",
    phoneHref: "tel:+917709775505",
    whatsappNumber: "917709775505",
    whatsappUrl: "https://wa.me/917709775505",
    email: "thecreativeunit.info@gmail.com",
    emailHref: "mailto:thecreativeunit.info@gmail.com",
    officeAddress:
      "The Creative Unit, 11, A Wing, Tridal Apartment, Naralibag, Chhatrapati Sambhajinagar, Maharashtra 431001",
    officeStreetAddress: "11, A Wing, Tridal Apartment, Naralibag",
    officeCity: "Chhatrapati Sambhajinagar",
    officeLegacyCity: "Aurangabad",
    officeRegion: "Maharashtra",
    officePostalCode: "431001",
    studioImageSrc: "/images/contact/studio-desk-founder.jpg",
    studioImageAlt:
      "Shubham S. Toke (Shubham Toke), Founder of The Creative Unit, at the Chhatrapati Sambhajinagar studio desk beside a cinema camera rig and glass plaque",
    // TODO(decision): Confirm exact studio opening hours shown on Google Business Profile.
    officeHours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
    // TODO(decision): Replace with exact Google Business Profile share link once verification completes.
    googleBusinessProfileUrl:
      "https://www.google.com/maps/search/?api=1&query=Tridal+Apartment,+Naralibag,+Chhatrapati+Sambhajinagar,+Maharashtra+431001",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Tridal+Apartment,+Naralibag,+Chhatrapati+Sambhajinagar,+Maharashtra+431001&output=embed",
    citiesServed: [
      "Chhatrapati Sambhajinagar",
      "Pune",
      "Mumbai",
      "Nashik",
      "Jalgaon",
      "Buldhana",
    ],
    localSeoAreas: [
      "Chhatrapati Sambhajinagar",
      "Aurangabad",
      "Pune",
      "Mumbai",
      "Nashik",
      "Jalgaon",
      "Buldhana",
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
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Clients", href: "/clients" },
    { label: "Join", href: "/join" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    badge: "The Creative Unit · Est. 2026",
    eyebrow:
      "Chhatrapati Sambhajinagar · Pune · Mumbai · Nashik · Jalgaon · Buldhana",
    headlineLine1: "The unit behind",
    headlineAccent: "your brand.",
    intro:
      "Strategy, content, marketing, and production handled by one team for retail and lifestyle brands across Maharashtra.",
    heroImageSrc: "/images/hero/studio-hero-portrait.jpg",
    heroImageAlt:
      "The Creative Unit sunlit portrait studio overlooking the city with cinema camera rig",
    heroImageCaption: "Strategy · Content · Marketing · Production",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Explore our clients", href: "/clients" },
  },
  showreel: {
    eyebrow: "One Year Complete · Studio Anniversary Showreel",
    title: "One Year Down. This Was Only The First Take.",
    description:
      "One coffee. One table. A name nobody knew yet. Twelve months of late nights, last takes, and the unseen work before the camera rolls—turning strangers into a driven team built to create what lasts in Chhatrapati Sambhajinagar.",
    quote:
      "One year down, and this was only the first take. We’re not here to participate. We’re here to dominate.",
    posterSrc: "/images/showreel/first-take-poster.jpg",
    posterAlt:
      "The Creative Unit First Year Anniversary Showreel — opening frame in Chhatrapati Sambhajinagar",
    videoSrc: "/videos/tcu-the-first-take.mp4" as string | null,
    instagramUrl: "https://www.instagram.com/reel/Dhk-t4Uop2-/",
    youtubeUrl: "https://www.youtube.com/watch?v=VaIvrmci5xA",
    youtubeId: "VaIvrmci5xA" as string | null,
    duration: "PT1M56S",
    durationSeconds: 116,
    durationLabel: "01:56 · First Year Anniversary Film",
    uploadDate: "2026-12-30T00:00:00+05:30",
    hashtags: [
      "#TheCreativeUnit",
      "#CreativeAgency",
      "#ChhatrapatiSambhajinagar",
      "#BrandBuilding",
      "#FirstYearAnniversary",
    ],
    keywords: [
      "The Creative Unit First Year Anniversary",
      "One Year Complete The Creative Unit",
      "Chhatrapati Sambhajinagar Creative Agency",
      "BrandBuilding",
      "FirstYearAnniversary",
      "TCU The First Take",
      "The Creative Unit Showreel",
    ],
  },
  steps: [
    {
      number: "01",
      title: "Discover",
      color: "#EE00AE",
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
      color: "#FF0101",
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
    headline:
      "A strategic growth partner for local retail businesses, not just a reel-making agency.",
    lead: "Founded on 1 January 2026 in Chhatrapati Sambhajinagar (Aurangabad), The Creative Unit brings strategy, content, marketing, and production together under one team for retail and lifestyle brands across Maharashtra.",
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
    officeImageSrc: "/images/about/studio-chhatrapati-sambhajinagar.jpg",
    officeImageAlt:
      "The Creative Unit studio presence in Chhatrapati Sambhajinagar (Aurangabad)",
    officeCaption:
      "Visit-ready studio in Chhatrapati Sambhajinagar (Aurangabad), serving clients across Pune, Mumbai, Nashik, Jalgaon, and Buldhana.",
    teamEyebrow: "The Crew",
    teamHeadline: "Meet The Creative Unit",
    teamLead:
      "A multidisciplinary team in Chhatrapati Sambhajinagar combining strategy, on-set cinematography, design, tech, and performance marketing under one roof.",
    teamImageSrc: "/images/about/team-the-creative-unit.jpg",
    teamImageAlt:
      "The Creative Unit studio team in Chhatrapati Sambhajinagar — Founder Shubham S. Toke, Website Developer Yash Ghodele, and crew collaborating on brand campaigns",
    teamCaption:
      "The Creative Unit (TCU) team — Founder Shubham S. Toke, Website Developer Yash Ghodele, and studio crew — planning shoots and client rollouts.",
    teamPods: [
      {
        title: "Strategy & Client Partnerships",
        focus: "Monthly roadmaps, brand positioning & showroom alignment",
        accent: "#0466D1",
      },
      {
        title: "Scripting & Creative Direction",
        focus: "Hooks, reel concepts, on-camera storytelling & campaigns",
        accent: "#EE00AE",
      },
      {
        title: "Cinematography & Post",
        focus: "On-location shoots, lighting, colour & short-form editing",
        accent: "#F06522",
      },
      {
        title: "Brand Design & Visuals",
        focus: "Carousels, visual identities, print & AI-assisted frames",
        accent: "#C600EE",
      },
      {
        title: "Performance & Growth Ads",
        focus: "Meta Ads, Google Ads, local lead funnels & reporting",
        accent: "#7DCDCB",
      },
      {
        title: "Web, Tech & Event Ops",
        focus: "Custom web builds, launch activations & crew coordination",
        accent: "#00112C",
      },
    ] satisfies TeamPod[],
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
