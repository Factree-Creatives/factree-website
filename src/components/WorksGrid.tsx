"use client";

import { useCallback, useState } from "react";
import { categories, itemAlt, itemImage, items } from "@/data/content";
import Overlay from "./Overlay";

export default function WorksGrid() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = items.find((i) => i.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setOpenId((cur) => {
      const i = items.findIndex((x) => x.id === cur);
      return i < 0 ? cur : items[(i + dir + items.length) % items.length].id;
    });
  }, []);

  return (
    <>
      <div className="worksFilters">
        {categories.map((c) => (
          <a key={c.id} className="chip" href={`#${c.id}`} style={{ display: "inline-grid", placeItems: "center" }}>
            {c.name}
          </a>
        ))}
      </div>
      {categories.map((c) => (
        <section key={c.id} id={c.id} className="worksSection">
          <h2>{c.name}</h2>
          <p className="sub">{c.sub}</p>
          <div className="grid">
            {items
              .filter((i) => i.cats[0] === c.id)
              .map((i) => (
                <button key={i.id} onClick={() => setOpenId(i.id)} aria-label={`${itemAlt(i)}${i.kind === "video" ? " (video)" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={itemImage(i, "card")} alt={itemAlt(i)} loading="lazy" />
                  <div className="cap">
                    <b>{i.client ?? i.title}</b>
                    <span>{i.client ? i.title : "\u00a0"}</span>
                  </div>
                </button>
              ))}
          </div>
        </section>
      ))}
      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
