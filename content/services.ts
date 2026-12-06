export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  summary: string;
  accentColor: string;
  subServices: string[];
  howWeDeliver: string[];
  idealFor: string;
}

export const services: ServiceItem[] = [
  {
    slug: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    shortDescription:
      "Full-funnel social presence across Instagram, Facebook, and YouTube built for consistent discovery and brand recall.",
    summary:
      "We manage your day-to-day digital footprint with structured monthly calendars, platform-native formats, and consistent brand voice—turning scattered posting into a reliable customer touchpoint.",
    accentColor: "#F06522",
    subServices: [
      "Instagram, Facebook & YouTube channel management",
      "Monthly content calendar & campaign planning",
      "Copywriting, hooks & regional storytelling",
      "Audience engagement & profile optimisation",
      "Launch & seasonal campaign rollouts",
    ],
    howWeDeliver: [
      "Audit current channels, competitor positioning, and customer questions.",
      "Map a monthly deliverable mix of reels, carousels, and stories tailored to your business.",
      "Schedule and publish consistently across Instagram, Facebook, and YouTube.",
      "Review monthly insights to refine formats and messaging every cycle.",
    ],
    idealFor:
      "Retail showrooms, healthcare clinics, hospitality venues, and regional brands seeking steady digital momentum.",
  },
  {
    slug: "performance-marketing",
    number: "02",
    title: "Performance Marketing",
    shortDescription:
      "Targeted Meta Ads and Google Ads engineered for qualified enquiries, showroom visits, and measurable lead flow.",
    summary:
      "Creative only works harder when the right audience sees it. We structure, launch, and optimise Meta Ads and Google Ads campaigns designed around real enquiries in your target cities.",
    accentColor: "#FF0000",
    subServices: [
      "Meta Ads (Instagram & Facebook lead generation)",
      "Google Search, Display & YouTube Ads",
      "Local city & radius targeting across Maharashtra",
      "Ad creative testing (video hooks & static variants)",
      "Conversion tracking & landing journey alignment",
    ],
    howWeDeliver: [
      "Define the offer, target geography, and qualification criteria before spending.",
      "Produce scroll-stopping ad creatives—video and static—built specifically for paid placements.",
      "Launch structured ad sets across Meta and Google with clean tracking.",
      "Continuously iterate creatives and targeting based on enquiry quality.",
    ],
    idealFor:
      "Real estate developments, travel operators, renewable energy businesses, and high-ticket retail stores.",
  },
  {
    slug: "creative-graphic-design",
    number: "03",
    title: "Creative & Graphic Design",
    shortDescription:
      "Distinctive visual systems, social carousels, campaign posters, and brand graphics with unmistakable polish.",
    summary:
      "From educational carousels to bold festive campaigns, our design team builds crisp, consistent visual assets that elevate how your brand is perceived on every screen.",
    accentColor: "#7DCDCB",
    subServices: [
      "Social media carousels & story design systems",
      "Campaign key visuals & launch posters",
      "Brand identity guidelines & visual direction",
      "Print & outdoor showroom collateral",
      "Ad creative layouts & typography systems",
    ],
    howWeDeliver: [
      "Establish typography, colour hierarchy, and layout rules tailored to your category.",
      "Design reusable modular templates paired with bespoke campaign artwork.",
      "Deliver multi-format exports ready for Instagram, WhatsApp, print, and paid ads.",
    ],
    idealFor:
      "Brands moving away from generic templates toward a signature visual identity.",
  },
  {
    slug: "video-content-production",
    number: "04",
    title: "Video & Content Production",
    shortDescription:
      "On-location shoots, short-form reels, promotional brand films, and product videos directed for high retention.",
    summary:
      "Our production crew handles scripting, cinematography, lighting, directing, and editing—creating sharp short-form reels and brand films right on your floor or in studio.",
    accentColor: "#EAD51B",
    subServices: [
      "Short-form reels & vertical video production",
      "Promotional brand & showroom films",
      "Product showcase & lifestyle shoots",
      "Scriptwriting, anchoring & on-camera direction",
      "Color grading, sound design & motion editing",
    ],
    howWeDeliver: [
      "Pre-produce shot lists, scripts, and props ahead of every shoot day.",
      "Direct and film efficiently on location with our cinematography unit.",
      "Edit paced, sound-designed reels and long-form cuts ready for organic and paid use.",
    ],
    idealFor:
      "Fashion showrooms, furniture & interiors, entertainment parks, and restaurants.",
  },
  {
    slug: "ai-powered-creativity",
    number: "05",
    title: "AI-Powered Creativity",
    shortDescription:
      "AI films, speculative ad concepts, and bespoke visual worlds crafted under our dedicated TCU AI Productions unit.",
    summary:
      "We pair agency art direction with modern generative video and image workflows to build impossible locations, historical narratives, and rapid concept films—always transparently labelled AI visual by TCU.",
    accentColor: "#C600EE",
    subServices: [
      "AI brand films & historical/cultural storytelling",
      "Concept ad commercials without heavy physical sets",
      "Bespoke editorial AI visuals & campaign moodboards",
      "Regional Marathi & multilingual AI voiceover narratives",
      "Hybrid live-action + AI post-production",
    ],
    howWeDeliver: [
      "Develop storyboards, visual references, and narrative scripts like a traditional film.",
      "Generate and art-direct consistent scenes, lighting, and motion sequences.",
      "Finish with professional editing, sound design, and voiceover.",
    ],
    idealFor:
      "Brands wanting ambitious visual storytelling, heritage films, or rapid campaign concepts.",
  },
  {
    slug: "influencer-marketing",
    number: "06",
    title: "Influencer Marketing",
    shortDescription:
      "Curated creator collaborations across Chhatrapati Sambhajinagar, Pune, Mumbai, and Nashik that feel native to the city.",
    summary:
      "Through our creator network and Unfiltered TCU cultural lens, we connect brands with local voices, micro-creators, and anchors who bring authentic footfall and trust.",
    accentColor: "#F06522",
    subServices: [
      "Local creator & micro-influencer shortlisting",
      "Briefing, script alignment & shoot coordination",
      "Launch visits & showroom walk-through activations",
      "On-camera talent, anchors & models",
      "Usage rights & amplification coordination",
    ],
    howWeDeliver: [
      "Match creators by city, audience fit, and tone—not vanity follower counts alone.",
      "Coordinate briefing, shoot logistics, and brand guardrails.",
      "Amplify top creator reels alongside your primary brand calendar.",
    ],
    idealFor:
      "New store launches, restaurants, kids zones, fashion retail, and city-level activations.",
  },
  {
    slug: "brand-management",
    number: "07",
    title: "Brand Management",
    shortDescription:
      "Long-term strategic positioning, creative direction, and retainer stewardship so every channel speaks one language.",
    summary:
      "We step in as your ongoing creative and brand partner—aligning store experience, digital presence, ad messaging, and visual discipline month after month.",
    accentColor: "#7DCDCB",
    subServices: [
      "Brand positioning & messaging architecture",
      "Monthly retainer creative direction",
      "Cross-channel visual & tone consistency",
      "Campaign oversight across organic, paid & creator touchpoints",
      "Quarterly creative refreshes & launch strategy",
    ],
    howWeDeliver: [
      "Align directly with founders and business owners on quarterly priorities.",
      "Unify design, video, paid media, and creator execution under one creative direction.",
      "Maintain strict brand standards across every public touchpoint.",
    ],
    idealFor:
      "Growing multi-location businesses and established showrooms scaling across Maharashtra.",
  },
  {
    slug: "event-wedding-content",
    number: "08",
    title: "Event & Wedding Content",
    shortDescription:
      "Same-day edits, candid vertical coverage, and cultural storytelling powered by our Unfiltered TCU production energy.",
    summary:
      "Modern celebrations and brand events move fast. We capture dynamic vertical stories, behind-the-scenes energy, and rapid highlight reels built to be shared while the moment is still alive.",
    accentColor: "#EAD51B",
    subServices: [
      "Vertical event & wedding reel coverage",
      "Same-day / next-day highlight edits",
      "Brand launch & showroom opening coverage",
      "Behind-the-scenes cultural & lifestyle storytelling",
      "Dedicated on-site content crew",
    ],
    howWeDeliver: [
      "Map key moments, entrances, and aesthetic details ahead of the event.",
      "Capture unobtrusive, high-energy vertical and horizontal footage.",
      "Deliver polished edits quickly for instant social sharing.",
    ],
    idealFor:
      "Store openings, flagship launches, live entertainment events, and destination weddings.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
