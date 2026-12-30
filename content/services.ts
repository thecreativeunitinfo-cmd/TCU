export interface ServiceItem {
  slug: string;
  legacySlugs?: string[];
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
    slug: "social-media-management",
    legacySlugs: ["digital-marketing"],
    number: "01",
    title: "Social Media Management",
    shortDescription:
      "Instagram, Facebook and YouTube run end to end: planning, posting and community.",
    summary:
      "We manage your complete day-to-day social footprint with structured monthly calendars, platform-native formats, and consistent brand voice across Instagram, Facebook, and YouTube.",
    accentColor: "#B0FB24",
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
    slug: "brand-management",
    number: "02",
    title: "Brand Growth & Management Consultancy",
    shortDescription:
      "Positioning, strategy and a clear roadmap to grow your brand.",
    summary:
      "We step in as your ongoing strategic and creative partner—aligning showroom experience, digital presence, messaging, and visual discipline month after month.",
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
    slug: "performance-marketing",
    number: "03",
    title: "Digital & Performance Marketing",
    shortDescription:
      "Meta Ads and Google Ads built around leads, sales and return on spend.",
    summary:
      "Creative works harder when the right audience sees it. We structure, launch, and optimise Meta Ads and Google Ads campaigns engineered around qualified enquiries in your target cities.",
    accentColor: "#F06522",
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
    slug: "seo-management",
    number: "04",
    title: "SEO Management & Meta SEO Boosting",
    shortDescription:
      "Get found on Google search and discovered on Instagram and Facebook.",
    summary:
      "We combine local and technical search optimization with social keyword and profile architecture so high-intent customers discover your brand both on Google and across Meta feeds.",
    accentColor: "#0466D1",
    subServices: [
      "Google Search & local city keyword architecture",
      "Google Business Profile visibility & discovery optimisation",
      "Instagram & Facebook profile, bio, and reel search optimisation",
      "Search-led content briefs & metadata structuring",
      "Monthly ranking and discovery reporting",
    ],
    howWeDeliver: [
      "Map how local buyers actually search on Google Maps, Search, and Instagram.",
      "Structure pages, captions, hashtags, and business profiles around real search intent.",
      "Track organic search impressions alongside social discovery growth.",
    ],
    idealFor:
      "Local showrooms, clinics, schools, travel desks, and service businesses relying on high-intent city discovery.",
  },
  {
    slug: "ad-commercials",
    number: "05",
    title: "Ad Commercials",
    shortDescription:
      "Scripted brand films and promo ads, from concept to final cut.",
    summary:
      "From crisp product promo commercials to full narrative brand spots, we handle concept development, scripting, casting, direction, and final commercial finishing.",
    accentColor: "#EAD51B",
    subServices: [
      "Commercial concept & script development",
      "Storyboard & pre-production planning",
      "On-set / studio commercial direction & lighting",
      "Voiceover, music scoring & broadcast finishing",
      "Multi-aspect exports for Meta, YouTube & showroom screens",
    ],
    howWeDeliver: [
      "Lock a tight commercial hook, offer clarity, and visual treatment before shoot day.",
      "Direct and film high-polish commercial frames efficiently on set.",
      "Deliver campaign cuts tailored for paid ads, YouTube pre-roll, and retail displays.",
    ],
    idealFor:
      "Seasonal showroom campaigns, flagship product launches, and festival retail pushes.",
  },
  {
    slug: "video-content-production",
    number: "06",
    title: "Content Production",
    shortDescription:
      "Reels, shoots, cinematography and editing for every platform.",
    summary:
      "Our production crew handles scripting, cinematography, lighting, directing, and editing—creating sharp short-form reels and visual stories right on your floor or in studio.",
    accentColor: "#7DCDCB",
    subServices: [
      "Short-form reels & vertical video production",
      "Product showcase & lifestyle photography/video",
      "Scriptwriting, anchoring & on-camera direction",
      "On-location showroom & hospitality shoots",
      "Color grading, sound design & paced editing",
    ],
    howWeDeliver: [
      "Pre-produce shot lists, scripts, and props ahead of every shoot day.",
      "Direct and film efficiently on location with our cinematography unit.",
      "Edit paced, sound-designed reels ready for organic and paid distribution.",
    ],
    idealFor:
      "Fashion showrooms, furniture & interiors, entertainment parks, and restaurants.",
  },
  {
    slug: "ai-powered-creativity",
    number: "07",
    title: "AI Content & AI Films",
    shortDescription: "AI visuals, videos and films by TCU AI Productions.",
    summary:
      "We pair agency art direction with modern generative video and image workflows under TCU AI Productions—building historical narratives, speculative commercials, and campaign visuals always labelled AI visual by TCU.",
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
    slug: "creative-graphic-design",
    number: "08",
    title: "Graphic Design",
    shortDescription:
      "Posts, carousels, stories and brand creatives that stop the scroll.",
    summary:
      "From educational carousels to bold festive campaigns and print collateral, our design team builds crisp typography-led visuals that sharpen how your brand is perceived everywhere.",
    accentColor: "#EE00AE",
    subServices: [
      "Social media posts, carousels & story design systems",
      "Campaign key visuals & launch posters",
      "Brand identity guidelines & visual direction",
      "Print, packaging & outdoor showroom collateral",
      "Ad creative layouts & modular template kits",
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
    slug: "ui-design",
    number: "09",
    title: "UI Design",
    shortDescription: "Clean, easy-to-use interfaces for apps and websites.",
    summary:
      "We design intuitive, conversion-ready web and product interfaces with clear hierarchy, structured design tokens, and responsive clarity across desktop and mobile.",
    accentColor: "#0466D1",
    subServices: [
      "Website UI systems & landing page architecture",
      "Web app & dashboard interface design",
      "Design tokens, typography & component libraries",
      "Mobile-first responsive layouts & prototypes",
      "Interactive UX audits & conversion refinements",
    ],
    howWeDeliver: [
      "Map user journeys and conversion goals before laying out wireframes.",
      "Build a cohesive visual system with clean typography, contrast, and spacing.",
      "Deliver developer-ready components and responsive breakpoints.",
    ],
    idealFor:
      "Businesses upgrading outdated web presences or launching digital tools and campaigns.",
  },
  {
    slug: "web-development",
    number: "10",
    title: "Web Development",
    shortDescription: "Fast, modern business and brand websites.",
    summary:
      "We engineer fast, search-friendly, mobile-responsive websites and landing experiences wired cleanly to analytics, lead forms, and WhatsApp conversion flows.",
    accentColor: "#B0FB24",
    subServices: [
      "Modern brand & business websites (Next.js / React)",
      "Campaign landing pages & lead capture funnels",
      "WhatsApp, CRM & Google Sheets webhook integrations",
      "Technical SEO, OpenGraph & structured data setup",
      "Edge deployment & performance optimisation",
    ],
    howWeDeliver: [
      "Translate approved UI into clean, accessible, fast-loading code.",
      "Integrate form validation, tracking events, and instant lead handoffs.",
      "Verify Core Web Vitals, mobile layouts, and live production deployment.",
    ],
    idealFor:
      "Brands needing a trustworthy digital headquarters that turns ad clicks and search traffic into enquiries.",
  },
  {
    slug: "event-wedding-content",
    number: "11",
    title: "Wedding Shoots & Photography",
    shortDescription:
      "Wedding and event photo and video coverage by Unfiltered TCU.",
    summary:
      "Led by our Unfiltered TCU creative lens, we capture modern wedding celebrations, candid portraits, and rapid-turnaround vertical reels designed to be relived and shared immediately.",
    accentColor: "#F06522",
    subServices: [
      "Candid wedding photography & visual storytelling",
      "Vertical wedding & celebration reel coverage",
      "Same-day / next-day highlight edits",
      "Pre-wedding & family portrait direction",
      "Dedicated on-site content crew",
    ],
    howWeDeliver: [
      "Coordinate key ceremonies, rituals, and family moments ahead of the event.",
      "Capture unobtrusive candid photography alongside vertical highlight reels.",
      "Deliver curated photo sets and ready-to-post edits with fast turnaround.",
    ],
    idealFor:
      "Modern weddings, milestone family celebrations, and destination events.",
  },
  {
    slug: "influencer-marketing",
    number: "12",
    title: "Influencer Management",
    shortDescription:
      "Influencer sourcing, collaborations and campaign management.",
    summary:
      "Through our Maharashtra creator network, we connect brands with local voices, micro-influencers, and anchors across Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon, and Buldhana who bring authentic footfall.",
    accentColor: "#7DCDCB",
    subServices: [
      "Local creator & micro-influencer shortlisting",
      "Briefing, script alignment & shoot coordination",
      "Launch visits & showroom walk-through activations",
      "On-camera talent, anchors & models",
      "Usage rights & paid amplification coordination",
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
    slug: "event-management",
    number: "13",
    title: "Event Management",
    shortDescription:
      "Events planned and run end to end, from concept to execution.",
    summary:
      "From flagship showroom openings and brand pop-ups to city activations and curated experiences, we handle concept planning, stage aesthetics, vendor coordination, and live execution.",
    accentColor: "#EE00AE",
    subServices: [
      "Flagship showroom launches & store openings",
      "Brand pop-ups, mall activations & experiential setups",
      "Vendor, hospitality & stage production coordination",
      "Live coverage crew & creator guest management",
      "End-to-end event timeline & run-of-show management",
    ],
    howWeDeliver: [
      "Define the event concept, guest flow, branding touchpoints, and schedule.",
      "Coordinate production partners, setup teams, and on-ground crew.",
      "Run the launch smoothly while capturing content for post-event amplification.",
    ],
    idealFor:
      "Retail launches, real estate previews, brand anniversaries, and community activations.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find(
    (service) => service.slug === slug || service.legacySlugs?.includes(slug)
  );
}

export function getAllServiceSlugParams(): { slug: string }[] {
  const params: { slug: string }[] = [];
  for (const service of services) {
    params.push({ slug: service.slug });
    for (const legacy of service.legacySlugs ?? []) {
      params.push({ slug: legacy });
    }
  }
  return params;
}
