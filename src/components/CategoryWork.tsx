"use client";

import { useMemo, useState } from "react";
import type { Item } from "@/data/content";
import Lightbox from "./Lightbox";

/** Filter chips (type and client) on top of the full set of work in one category. */
export default function CategoryWork({ list }: { list: Item[] }) {
  const [f, setF] = useState("all");

  const chips = useMemo(() => {
    const out: { id: string; label: string }[] = [];
    const kinds = new Set(list.map((i) => i.kind));
    if (kinds.size > 1) out.push({ id: "kind:video", label: "Video" }, { id: "kind:image", label: "Photo and design" });
    const counts = new Map<string, number>();
    list.forEach((i) => i.client && counts.set(i.client, (counts.get(i.client) ?? 0) + 1));
    [...counts.entries()]
      .filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1])
      .forEach(([c]) => out.push({ id: `client:${c}`, label: c }));
    return out;
  }, [list]);

  const shown = useMemo(() => {
    if (f === "all") return list;
    const [k, v] = [f.slice(0, f.indexOf(":")), f.slice(f.indexOf(":") + 1)];
    return list.filter((i) => (k === "kind" ? i.kind === v : i.client === v));
  }, [f, list]);

  return (
    <>
      {chips.length > 1 && (
        <div className="filters" role="group" aria-label="Filter work">
          <button className="chip" aria-pressed={f === "all"} onClick={() => setF("all")}>
            All
          </button>
          {chips.map((c) => (
            <button key={c.id} className="chip" aria-pressed={f === c.id} onClick={() => setF(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      )}
      <Lightbox key={f} list={shown} mode="masonry" />
    </>
  );
}
