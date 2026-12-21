import dims from "./dimensions.json";

export type CategoryId = "pixels-prose" | "lens-motion" | "showtime";

export const categories: { id: CategoryId; name: string; sub: string; blurb: string }[] = [
  {
    id: "pixels-prose",
    name: "Pixels & Prose",
    sub: "Graphic design and copywriting",
    blurb: "Infographics, eDMs, key visuals, brochures and the words that go with them.",
  },
  {
    id: "lens-motion",
    name: "Lens & Motion",
    sub: "Video and photography",
    blurb: "Event films, podcast series, brand videos and photo sets.",
  },
  {
    id: "showtime",
    name: "Showtime",
    sub: "Events, booths and stages",
    blurb: "Booth design, stage visuals and on-site management for conferences and townhalls.",
  },
];

export type Item = {
  id: string;
  kind: "image" | "video";
  title: string;
  client?: string;
  cats: CategoryId[];
  /** images: slug of /public/work/<slug>-card.webp and -full.webp */
  slug?: string;
  /** videos: YouTube id */
  videoId?: string;
  w: number;
  h: number;
};

const D = dims as Record<string, { w: number; h: number }>;

function img(slug: string, title: string, client: string | undefined, cats: CategoryId[]): Item {
  const d = D[slug] ?? { w: 4, h: 3 };
  return { id: slug, kind: "image", slug, title, client, cats, w: d.w, h: d.h };
}

function vid(videoId: string, title: string, client: string | undefined, cats: CategoryId[]): Item {
  return { id: `yt-${videoId}`, kind: "video", videoId, title, client, cats, w: 16, h: 9 };
}

const PP: CategoryId = "pixels-prose";
const LM: CategoryId = "lens-motion";
const ST: CategoryId = "showtime";

// NOTE: titles and client names below were taken from file names and what is visible in each
// piece, and approved for display. When Sanity is wired in, this file is replaced by the CMS.
export const items: Item[] = [
  // Showtime
  img("s1-onecon", "OneConnect 2026 stage", "SentinelOne", [ST]),
  img("s1-stage", "Partner event stage and screens", "SentinelOne", [ST]),
  img("s1-aus", "Aus CyberCon 2025 booth", "SentinelOne", [ST]),
  img("s1-indosec", "Indosec booth render", "SentinelOne", [ST]),
  img("s1-govware", "GovWare 2025 booth preview", "SentinelOne", [ST]),
  img("s1-mockup", "Booth mock-up", "SentinelOne", [ST]),
  img("hyperspeed", "Event layout proposal", "Hyperspeed", [ST]),
  img("cl-broadcast", "Broadcast asset pack", "Campus Legends", [ST, PP]),

  // Pixels & Prose
  img("s1-ooh", "CyberDSA out-of-home banner", "SentinelOne", [PP]),
  img("myr-led", "LED display catalogue", "MyRepublic Events", [PP]),
  img("myr-kiosk", "Events registration kiosk", "MyRepublic Events", [PP]),
  img("cl-chat", "Campus Legends: group chat", "NCPG x Campus Legends", [PP]),
  img("cl-loot", "Campus Legends: loot boxes", "NCPG x Campus Legends", [PP]),
  img("cl-debt", "Campus Legends: debt", "NCPG x Campus Legends", [PP]),
  img("cgs", "Margin Financing series thumbnail", "CGS International", [PP]),
  img("sing-sap", "SAP cloud migration infographic", "Singtel", [PP]),
  img("sing-aws", "AWS cloud infographic", "Singtel", [PP]),
  img("sing-d365", "Customer insights infographic", "Singtel", [PP]),
  img("sing-sign", "E-signatures infographic", "Singtel", [PP]),
  img("sing-net", "Managed network infographic", "Singtel", [PP]),
  img("sing-azure", "Azure infographic", "Singtel", [PP]),
  img("sing-m365", "Remote work infographic", "Singtel", [PP]),
  img("sing-brochure", "Product brochure", "Singtel Business", [PP]),
  img("sing-edm", "Cloud strategy eDM", "Singtel", [PP]),
  img("sing-banner", "Public cloud banner", "Singtel", [PP]),
  img("sing-kv", "Staying stronger together key visual", "Singtel", [PP]),

  // Lens & Motion: video (pulled from the existing Squarespace Video and Events pages)
  vid("3yt1BMjMfpM", "Behind the scenes promo", "Tan Tock Seng Hospital", [LM]),
  vid("_NQEPqelrLM", "Roll Call, Ep. 42", "Nurses of TTSH", [LM]),
  vid("FPNsw8ezbMM", "Chief Nurse episode", "Nurses of TTSH", [LM]),
  vid("-e0lRl115FY", "Episode 12", "Nurses of TTSH", [LM]),
  vid("djXGQNif_QA", "CANS promo video", undefined, [LM]),
  vid("bmYN8yLDJDg", "Customer Success event", "Singtel", [LM, ST]),
  vid("yrLMBVM5AS0", "Go for Gold Townhall 2024", "Singtel", [LM, ST]),
  vid("C9aux72uNiA", "Singtel x SIM Cybersecurity", "Singtel", [LM]),
  vid("pwdLfg2JmGQ", "Anywheel x Singtel IoT", "Singtel", [LM]),
  vid("V-R2m1H4NFk", "GovWare highlights", "Trend Micro", [LM, ST]),
  vid("vxQD5AlHxzE", "Risk to resilience highlights", "Trend Micro", [LM, ST]),
  vid("3RyvLkzehO8", "Logistics", "Fortinet", [LM]),
  vid("PXjPl3U55D4", "Manufacturing", "Fortinet", [LM]),
  vid("ANR2Dfoiw60", "Automotive", "Fortinet", [LM]),
  vid("uTdRnRIwNI0", "Cares Week highlights", "Kenvue", [LM, ST]),
  vid("Q__qyJYFUeQ", "Open for Business", "Plus Performance", [LM]),
  vid("_y0saDg3W7Q", "Seminar", "ProTradersNetwork", [LM, ST]),
  vid("p8G_YbxPW40", "Season 4 Valorant group stages, Day 2", "Campus Legends", [ST, LM]),

  // Lens & Motion: photography
  img("nuh-1", "NUH photoset", "National University Hospital", [LM]),
  img("nuh-2", "NUH photoset", "National University Hospital", [LM]),
  img("nuh-3", "NUH photoset", "National University Hospital", [LM]),
  img("nuh-4", "NUH photoset", "National University Hospital", [LM]),
  img("nuh-5", "NUH photoset", "National University Hospital", [LM]),
  img("nuh-6", "NUH photoset", "National University Hospital", [LM]),
  img("sing-ph-1", "Townhall photos", "Singtel", [LM]),
  img("sing-ph-2", "Townhall photos", "Singtel", [LM]),
  img("sing-ph-3", "Townhall photos", "Singtel", [LM, ST]),
  img("sing-ph-4", "Townhall photos", "Singtel", [LM]),
  img("angpao", "Festive product photography", undefined, [LM]),
  img("portrait", "Portrait", undefined, [LM]),
];

export const slogan = "Full-service creative agency";

/**
 * Homepage hero reel. Each slide shows `reel` (an mp4 in /public/reels) when supplied.
 * PLACEHOLDER: no clips yet, so each slide shows its still with a slow zoom instead.
 */
export const heroSlides: { itemId: string; reel?: string }[] = [
  { itemId: "s1-stage" },
  { itemId: "sing-ph-3" },
  { itemId: "nuh-1" },
  { itemId: "myr-led" },
];

/** The four big tiles in the homepage Work section. */
export const workPicks = ["yt-_NQEPqelrLM", "s1-onecon", "cl-debt", "nuh-4"];

/** Small inline chip inside the homepage statement. PLACEHOLDER still until a short loop is supplied. */
export const statementChip = { itemId: "cl-loot", reel: undefined as string | undefined };

/** Hand-picked for the homepage: two per category, one per brand where possible. */
export const featuredIds = [
  "yt-_NQEPqelrLM", // Nurses of TTSH
  "s1-onecon", // SentinelOne OneConnect stage
  "cl-debt", // Campus Legends
  "nuh-4", // NUH photoset
  "sing-edm", // Singtel eDM
  "yt-V-R2m1H4NFk", // Trend Micro GovWare highlights
];

/** Images that rotate on each category tile on the homepage. */
export const coverIds: Record<CategoryId, string[]> = {
  "pixels-prose": ["cl-debt", "sing-edm", "myr-led", "cl-loot"],
  "lens-motion": ["nuh-4", "sing-ph-3", "nuh-1", "angpao"],
  showtime: ["s1-onecon", "s1-stage", "s1-aus", "hyperspeed"],
};

export const brands = [
  { id: "singtel", name: "Singtel" },
  { id: "sentinelone", name: "SentinelOne" },
  { id: "nuh", name: "National University Hospital" },
  { id: "fortinet", name: "Fortinet" },
  { id: "trendmicro", name: "Trend Micro" },
  { id: "myrepublic", name: "MyRepublic Business" },
  { id: "cgs", name: "CGS International" },
  { id: "kenvue", name: "Kenvue" },
];

export function itemsIn(cat: CategoryId) {
  return items.filter((i) => i.cats.includes(cat));
}

export function itemById(id: string) {
  return items.find((i) => i.id === id);
}

export const contact = {
  email: "sales@factreesg.com",
  phone: "+65 9105 7223",
  address: ["116 Changi Road", "Singapore 419718"],
  youtube: "https://www.youtube.com/channel/UCsHmlrRXeq7xDrcRPhG9CXQ",
  instagram: "https://www.instagram.com/factreesg",
  facebook: "https://www.facebook.com/factreesg",
};

export const nav = [
  { href: "/works", label: "What we do" },
  { href: "/aboutus", label: "What are we" },
  { href: "/reviews", label: "Words of flattery" },
  { href: "/muse", label: "Muse" },
  { href: "/contactus", label: "Come say hello!" },
];

export function itemImage(it: Item, size: "card" | "full" = "card") {
  if (it.kind === "image") return `/work/${it.slug}-${size}.webp`;
  return `https://i.ytimg.com/vi/${it.videoId}/${size === "full" ? "maxresdefault" : "hqdefault"}.jpg`;
}

export function itemAlt(it: Item) {
  return [it.client, it.title].filter(Boolean).join(": ");
}
