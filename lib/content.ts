export type ViewId = "home" | "map" | "societies" | "legal" | "contact";
export type Paper = { title: string; category: string; date: string; summary: string; pdf: string; featured?: boolean };

export const profile = {
  name: "Zohaib Qaiser",
  alias: "Drake",
  email: "czarzohaib@gmail.com",
  tagline: "My course is set for an uncharted sea.",
  roles: ["Independent developer", "Policy researcher", "MUN leader"],
  introduction: "I am a Lahore-based Cambridge student, independent builder, and youth advocate. Across 26+ Model UN conferences and global civic campaigns, I work where policy meets practice—then bring the same curiosity to useful digital products.",
  metrics: [
    { value: "26+", label: "MUN conferences chaired & attended" },
    { value: "10", label: "countries" },
    { value: "4", label: "continents" }
  ],
  links: {
    tadarak: "https://tadarak-app.vercel.app",
    github: "", // Add the direct Tadarak repository URL when available.
    mymun: "https://mymun.com/profile/391153/cv",
    x: "https://x.com/Bravo7116",
    linkedin: "https://www.linkedin.com/in/drake-qaiser/",
    facebook: "https://www.facebook.com/share/1DGdVUi8xD/"
  }
};

// Cities named in the supplied CV's conference/seminar record (Nov 2025–Apr 2026).
// Event-level roles and dates are omitted unless the CV explicitly identifies them.
export const locations = [
  { id: "bonn", city: "Bonn", country: "Germany", coordinates: [50.7374, 7.0982] as [number, number], role: "Secretary-General & Patron · MMUNS 2026", contribution: "Directed summit planning, Secretariat operations, committee management, and delegate affairs for MMUNS 2026.", motivation: "The summit was designed as a place for delegates to practice multilateral diplomacy. The work focused on thoughtful planning, clear operations, and meaningful committee experiences.", featured: true },
  { id: "new-york", city: "New York City", country: "United States", coordinates: [40.7128, -74.006] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists New York City in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "boston", city: "Boston", country: "United States", coordinates: [42.3601, -71.0589] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Boston in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "ankara", city: "Ankara", country: "Türkiye", coordinates: [39.9334, 32.8597] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Ankara in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "dubai", city: "Dubai", country: "United Arab Emirates", coordinates: [25.2048, 55.2708] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Dubai in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "ajman", city: "Ajman", country: "United Arab Emirates", coordinates: [25.4052, 55.5136] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Ajman in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "yongin", city: "Yongin", country: "South Korea", coordinates: [37.2411, 127.1776] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Yongin in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "berlin", city: "Berlin", country: "Germany", coordinates: [52.52, 13.405] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Berlin in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "lahore", city: "Lahore", country: "Pakistan", coordinates: [31.5204, 74.3587] as [number, number], role: "Home base · education & advocacy", contribution: "Based in Lahore, where Zohaib studies and contributes to youth-led civic initiatives.", motivation: "Local experience grounds international dialogue in the everyday realities of communities and young people." },
  { id: "london", city: "London", country: "United Kingdom", coordinates: [51.5072, -0.1276] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists London in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." },
  { id: "maastricht", city: "Maastricht", country: "Netherlands", coordinates: [50.8514, 5.691] as [number, number], role: "Conference / seminar record · details to add", contribution: "The CV lists Maastricht in the 2025–26 conferences and seminars record. Add a specific event or role when verified.", motivation: "Use this note to describe the relevant regional policy question once the event record is confirmed." }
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
  { id: "programming", eyebrow: "01 / Build", title: "Programming", accent: "Systems that serve people", text: "A builder's practice: ship clear interfaces, reduce friction, and keep the useful parts fast.", tags: ["Tadarak", "Product thinking", "Web engineering"], href: profile.links.tadarak, label: "Explore Tadarak" },
  { id: "esports", eyebrow: "02 / Compete", title: "Esports", accent: "Composure under pressure", text: "Competitive Call of Duty: a second-place silver medal and consecutive top-three finishes.", tags: ["Call of Duty", "2nd place", "Top 3 finishes"] },
  { id: "sports", eyebrow: "03 / Play", title: "Sports", accent: "Endurance is a practice", text: "Club football milestones with SA Gardens FC and Rising Stars FC, including Best Player and Player of the Month recognitions.", tags: ["SA Gardens FC", "Rising Stars FC", "Best Player"] }
];

// Put PDFs in public/papers, then add one entry per document below.
export const papers: Paper[] = [];
