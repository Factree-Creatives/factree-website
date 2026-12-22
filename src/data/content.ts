import gallery from "./gallery.json";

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
  /** videos: YouTube id */
  videoId?: string;
  w: number;
  h: number;
};

/** A titled group of work on a category page, following the grouping of the old Squarespace pages. */
export type Section = { cat: CategoryId; title: string; note: string; items: Item[] };

const PP: CategoryId = "pixels-prose";
const LM: CategoryId = "lens-motion";
const ST: CategoryId = "showtime";

function vid(videoId: string, title: string, client: string | undefined, cats: CategoryId[]): Item {
  return { id: `yt-${videoId}`, kind: "video", videoId, title, client, cats, w: 16, h: 9 };
}

export const videos: Item[] = [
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
];

type Raw = { cat: string; title: string; note: string; images: [string, number, number][] };

/** Images live in /public/work/<id>-card.webp and -full.webp; the lists are in gallery.json. */
export const sections: Section[] = (gallery as unknown as Raw[]).map((g) => ({
  cat: g.cat as CategoryId,
  title: g.title,
  note: g.note,
  items: g.images.map(([id, w, h]) => ({
    id,
    kind: "image" as const,
    title: g.note,
    client: g.title,
    cats: [g.cat as CategoryId],
    w,
    h,
  })),
}));

export function sectionsIn(cat: CategoryId): Section[] {
  const own = sections.filter((s) => s.cat === cat);
  const v = videos.filter((i) => i.cats.includes(cat));
  if (!v.length) return own;
  const vs: Section = { cat, title: cat === ST ? "Event films" : "Video", note: cat === ST ? "Highlights and broadcasts" : "Films, podcasts and animation", items: v };
  return cat === LM ? [vs, ...own] : [...own, vs];
}

export function countIn(cat: CategoryId) {
  return sectionsIn(cat).reduce((n, s) => n + s.items.length, 0) + (cat === PP ? 8 : 0);
}

/** Image shown next to each category on the "What we do" page. */
export const coverIds: Record<CategoryId, string> = {
  "pixels-prose": "03-debt",
  "lens-motion": "nuh-080",
  showtime: "sentinelone-event-076",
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
  if (it.kind === "image") return `/work/${it.id}-${size}.webp`;
  return `https://i.ytimg.com/vi/${it.videoId}/${size === "full" ? "maxresdefault" : "hqdefault"}.jpg`;
}

export function itemAlt(it: Item) {
  return [it.client, it.title].filter(Boolean).join(": ");
}
