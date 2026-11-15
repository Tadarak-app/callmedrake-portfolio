export type ViewId = "home" | "services" | "map" | "societies" | "legal" | "hall" | "contact";
export type PaperCategory = "Employment & Skills" | "Tax Policy & Equity" | "Treaties & Model UN" | "Human Rights" | "Disaster Risk Reduction" | "Maritime Law";
export type Paper = {
  title: string;
  slug?: string;
  category: PaperCategory;
  date: string;
  summary: string;
  pdf: string;
  featured?: boolean;
  author?: string;
  source?: string;
};

export const paperCategories: PaperCategory[] = ["Employment & Skills", "Tax Policy & Equity", "Treaties & Model UN", "Human Rights", "Disaster Risk Reduction", "Maritime Law"];

export const profile = {
  name: "Zohaib Qaiser",
  alias: "Drake",
  email: "czarzohaib@gmail.com",
  tagline: "My course is set for an uncharted sea.",
  roles: ["Independent Software Developer", "International Policy Researcher", "Founder and CEO, Tadarak", "Owner, Vista Royal", "MUN leader"],
  introduction: "I am a Lahore-based Cambridge student, independent software developer, and international policy researcher, known online as Drake Qaiser, Drake, and Call Me Drake. I am the founder and CEO of Tadarak and owner of Vista Royal. Through engagement with Harvard IRC, 27+ Model UN conferences including Harvard MUN Online 2026 (HMUN Wave II), and global civic campaigns, I work where policy meets practice and build useful digital products.",
  metrics: [
    { value: "27+", label: "MUN conferences chaired & attended" },
    { value: "10", label: "countries" },
    { value: "4", label: "continents" }
  ],
  links: {
    tadarak: "https://tadarak-app.vercel.app",
    vistaRoyal: "https://vista-royal.vercel.app/",
    mymun: "https://mymun.com/profile/391153/cv",
    x: "https://x.com/Bravo7116",
    linkedin: "https://www.linkedin.com/in/drake-qaiser/",
    github: "https://github.com/Tadarak-app",
    pakistanTodayAuthor: "https://www.pakistantoday.com.pk/author/cmu0368is016pmsi7x1z9t9b1",
    pakistanTodayArticle: "https://www.pakistantoday.com.pk/2026/09/13/pakistan-needs-a-protection-screen-before-it-deports/",
    mmunsEvent: "https://mymun.com/conferences/mmuns-2026"
  }
};

export const serviceOffers = [
  {
    id: "portfolios",
    title: "Executive & Personal Portfolios",
    description: "Custom Next.js command centers, dark-mode design, clean UX, mobile-optimized, custom domains."
  },
  {
    id: "registration-portals",
    title: "Event & Institutional Registration Portals",
    description: "Registration hubs for MUNs, academies, schools, and workshops with custom dynamic forms and automated data handling."
  },
  {
    id: "storefronts",
    title: "E-Commerce & Retail Storefronts",
    description: "Product showcases, structured catalogs, and direct checkout/order workflows."
  },
  {
    id: "web-applications",
    title: "Web Applications & PWA Solutions",
    description: "Progressive Web Applications, installable on mobile devices, server routes, webhooks, and cloud hosting setup."
  }
] as const;

// City-centre WGS84 coordinates. HMUN Online uses Harvard Yard only as an institutional reference point.
export const locations = [
  {
    id: "bonn", city: "Bonn", country: "Germany", coordinates: [50.735262, 7.102463] as [number, number],
    role: "Secretary-General & Patron · MMUNS 2026",
    contribution: "Directed summit planning, Secretariat operations, committee management, and delegate affairs for MMUNS 2026.",
    context: "The summit created a structured space for delegates to practice multilateral diplomacy through careful preparation, clear operations, and purposeful committee work.", featured: true
  },
  {
    id: "new-york", city: "New York City", country: "United States", coordinates: [40.712728, -74.006015] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Conference and seminar participation in New York City forms part of Zohaib’s wider MUN record, grounded in youth policy, structured debate, and cross-border cooperation.",
    context: "His diplomatic practice brings preparation, negotiation, and a youth perspective into international policy conversations."
  },
  {
    id: "boston", city: "Boston", country: "United States", coordinates: [42.358834, -71.057830] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Boston is recorded among Zohaib’s conference and seminar stops, extending a practice built around informed debate, coalition-building, and international exchange.",
    context: "The focus is on translating careful research and discussion into clear, practical policy ideas."
  },
  {
    id: "hmun-online-2026", city: "Cambridge · Harvard Yard", country: "United States", coordinates: [42.374090, -71.116716] as [number, number], featured: true,
    role: "Harvard MUN Online 2026 · virtual participation",
    contribution: "Participated in Harvard Model United Nations Online 2026 through its virtual conference format. The Cambridge pin marks Harvard Yard as the institutional reference point; it does not indicate an in-person event or visit.",
    context: "HMUN Online is a remote conference organized in the Harvard MUN program. This map entry records the online conference while using Harvard Yard in Cambridge, Massachusetts only as a geographic reference."
  },
  {
    id: "ankara", city: "Ankara", country: "Türkiye", coordinates: [39.920776, 32.854050] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Conference activity in Ankara adds a regional perspective to Zohaib’s international MUN experience and ongoing work in youth advocacy.",
    context: "His approach to diplomacy centers respectful negotiation, close listening, and solutions that account for different national perspectives."
  },
  {
    id: "dubai", city: "Dubai", country: "United Arab Emirates", coordinates: [25.194843, 55.278195] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Dubai is part of Zohaib’s international conference record, strengthening his experience in cross-cultural dialogue and policy-focused exchange.",
    context: "The work connects a youth perspective with the shared questions that bring delegates and institutions into the same room."
  },
  {
    id: "ajman", city: "Ajman", country: "United Arab Emirates", coordinates: [25.406462, 55.555504] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Participation in conference and seminar activity in Ajman forms part of a broader record of international dialogue and civic engagement.",
    context: "Zohaib’s MUN practice emphasizes clear argument, collaboration across perspectives, and constructive outcomes."
  },
  {
    id: "yongin", city: "Yongin", country: "South Korea", coordinates: [37.240574, 127.178557] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Yongin appears in Zohaib’s conference and seminar record, reflecting a commitment to cross-cultural exchange and international policy learning.",
    context: "Engagement across different settings broadens the perspectives he brings to debate, research, and youth-led initiatives."
  },
  {
    id: "berlin", city: "Berlin", country: "Germany", coordinates: [52.517389, 13.395131] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Berlin is one of the international conference and seminar locations in Zohaib’s 2025–26 record, complementing his wider work in diplomacy and youth advocacy.",
    context: "His contribution is rooted in researched positions, purposeful debate, and the search for common ground."
  },
  {
    id: "lahore", city: "Lahore", country: "Pakistan", coordinates: [31.5204, 74.3587] as [number, number],
    role: "Home base · education & advocacy",
    contribution: "Lahore is home: the base for Zohaib’s studies, youth-led civic initiatives, and independent digital projects.",
    context: "Local experience keeps international dialogue connected to the everyday realities of communities and young people.", featured: true
  },
  {
    id: "london", city: "London", country: "United Kingdom", coordinates: [51.507446, -0.127765] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "London is recorded among Zohaib’s conference and seminar stops, extending his experience in formal debate and international exchange.",
    context: "He approaches diplomacy as a practice of preparation, listening, and building workable agreement across perspectives."
  },
  {
    id: "maastricht", city: "Maastricht", country: "Netherlands", coordinates: [50.851244, 5.690977] as [number, number],
    role: "International conference & seminar engagement · 2025–26",
    contribution: "Conference and seminar activity in Maastricht is part of Zohaib’s wider international record and policy-learning journey.",
    context: "Each MUN experience strengthens a research-led approach to negotiation, public service, and constructive multilateral dialogue."
  }
];

export const credentials = [
  { title: "Child Rights Toolkit", organization: "UNICEF", detail: "Child rights integration in global policy and partnership frameworks." },
  { title: "Monitoring & Evaluation of Early Warnings", organization: "UNITAR", detail: "Early-warning M&E, indicator design, baseline development, and disaster-risk reduction." },
  { title: "Youth, Peace & Security", organization: "UNSSC & FBA", detail: "Global YPS policy frameworks and in-country implementation." },
  { title: "Children and Armed Conflict", organization: "UNSSC & Government of Malta", detail: "International protection, monitoring, and advocacy for children." },
  { title: "Human Security Approach", organization: "UNSSC & UNTFHS", detail: "Applying human-security principles across peace, development, and humanitarian programming." },
  { title: "Human Rights Academy", organization: "Amnesty International", detail: "Training on energy transition, fossil fuels, climate change, refugees, and racial justice." }
];

export const societies = [
  { id: "programming", eyebrow: "01 / Build", title: "Programming", accent: "Systems that serve people", text: "A builder’s practice: ship clear interfaces, reduce friction, and keep the useful parts fast.", tags: ["Tadarak", "Product thinking", "Web engineering"], href: profile.links.tadarak, label: "Explore Tadarak" },
  { id: "esports", eyebrow: "02 / Compete", title: "Esports", accent: "One shot. One decision.", text: "A precision one-shot, one-kill marksman: patient sightlines, controlled aim, and decisive execution.", tags: ["VS Recon", "7.62 NATO", "Long-range precision"] },
  { id: "sports", eyebrow: "03 / Play", title: "Football", accent: "Endurance is a practice", text: "Club football milestones with SA Gardens FC and Rising Stars FC, including Best Player and Player of the Month recognition.", tags: ["SA Gardens FC", "Rising Stars FC", "International trials"] }
];

export const footballMilestones = [
  "Received an offer to play with PSG Academy in Qatar.",
  "Received trial and contract offers from clubs and programs in Malaysia and Thailand.",
  "Received direct call-ups and trial invitations from LFL and Division C teams.",
  "Recognized with Best Player and Player of the Month honors at club level."
];

export const reconLoadout = [
  { slot: "Muzzle", name: "Monolithic Suppressor", effect: "Boosts bullet damage range and velocity." },
  { slot: "Barrel", name: "23\" G-Force Barrel", effect: "Improves time-to-kill and long-range penetration." },
  { slot: "Underbarrel", name: "MFS R-Stop Handguard", effect: "Enhances hold breath, rechamber stabilization, recoil sway, ADS speed, and sprint-to-fire speed." },
  { slot: "Rear grip", name: "R-1 Shelf Grip", effect: "Improves ADS and jumping ADS speeds." },
  { slot: "Ammunition", name: "7.62 NATO Overpressured Rounds", effect: "Significantly boosts bullet velocity above 1,300 m/s." }
];

export const reconHighlights = ["Infinite one-tap headshot range", "Ultra-fast bullet velocity"];

export const historicalFigures = [
  { name: "Sultan Mehmed the Conqueror", epithet: "Fatih", era: "1432–1481", text: "The visionary strategist who conquered Constantinople and reshaped Eastern Mediterranean geopolitics." },
  { name: "Sir Francis Drake", epithet: "Navigator · Privateer", era: "c. 1540–1596", text: "The daring navigator and privateer whose high-seas maritime exploits redefined naval mobility." },
  { name: "Oruç Reis", epithet: "Barbarossa Aruj", era: "c. 1474–1518", text: "The corsair ruler of Algiers who defended Ottoman maritime frontiers." },
  { name: "Khizr Reis", epithet: "Hayreddin Barbarossa", era: "c. 1478–1546", text: "Grand Admiral of the Ottoman Navy who established Ottoman naval dominance across the Mediterranean." }
];

export const drakeNarrative = "Inspired by the relentless spirit of exploration and high-seas naval agility embodied by Sir Francis Drake, I adopted the name ‘Drake’ as a testament to charting bold, uncharted courses across technology and international policy.";

// Add a PDF under public/papers/ and a record here; set author only when the source identifies the author(s).
export const papers: Paper[] = [
  {
    title: "The Trap of the ‘Paper Degree’: Inside Pakistan’s Broken Youth Employment Engine",
    category: "Employment & Skills",
    date: "2026",
    summary: "Why credentials alone do not create productive work—and how foundational learning, portable skills, paid apprenticeships, and stronger demand from firms can connect young Pakistanis to lasting jobs.",
    pdf: "/papers/employment-paradox-youth-jobs.pdf",
    author: "Zohaib Qaiser",
    featured: true
  },
  {
    title: "Why Does the Taxman Find Some Pakistanis and Miss Others?",
    category: "Tax Policy & Equity",
    date: "2026",
    summary: "A look at Pakistan’s uneven tax reach, the difference between informal livelihoods and deliberate non-reporting, and practical ways to widen the tax base through simpler registration, fair enforcement, and visible public value.",
    pdf: "/papers/taxman-tax-base-pakistan.pdf",
    author: "Zohaib Qaiser"
  },
  {
    title: "Treaty of Islamabad: Kashmir, the Indus Waters, and Counter-Terrorism Cooperation",
    slug: "treaty-of-islamabad",
    category: "Treaties & Model UN",
    date: "2026",
    summary: "A Model United Nations simulation treaty prepared under the MMUN 2026 Pakistan–India Bilateral Track. It proposes a negotiated framework addressing Kashmir, Indus water governance, and counter-terrorism cooperation; it is a simulation document, not an official treaty between governments.",
    pdf: "/papers/treaty-of-islamabad-2026.pdf",
    source: "MMUN 2026 — Pakistan–India Bilateral Track",
    featured: true
  }
];

export function paperSlug(paper: Paper): string {
  if (paper.slug) return paper.slug;
  const filename = paper.pdf.split("/").pop() ?? "";
  return filename.replace(/\.pdf$/i, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-{2,}/g, "-").replace(/^-|-$/g, "");
}
