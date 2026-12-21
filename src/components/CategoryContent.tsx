"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { itemAlt, itemImage, type CategoryId, type Item } from "@/data/content";
import Overlay from "./Overlay";

const BATCH = 9;

/** Shows `count` items and adds another batch whenever the sentinel scrolls into view. */
function useInfinite(total: number) {
  const [count, setCount] = useState(Math.min(BATCH, total));
  const [el, sentinel] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!el || count >= total) return;
    const io = new IntersectionObserver(
      (es) => es.some((e) => e.isIntersecting) && setCount((c) => Math.min(c + BATCH, total)),
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el, count, total]);
  return { count, sentinel, more: count < total };
}

function Tile({ it, onOpen, crop }: { it: Item; onOpen: () => void; crop?: string }) {
  return (
    <button className="tile" onClick={onOpen} aria-label={`${itemAlt(it)}${it.kind === "video" ? " (video)" : ""}`}>
      <span className="tileImg" style={crop ? { aspectRatio: crop } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={itemImage(it, "card")} alt="" loading="lazy" className={crop ? "cover" : undefined} />
        {it.kind === "video" && <span className="play" aria-hidden />}
      </span>
      <span className="cap">
        <b>{it.client ?? it.title}</b>
        <em>{it.client ? it.title : "\u00a0"}</em>
      </span>
    </button>
  );
}

export default function CategoryContent({ cat, list }: { cat: CategoryId; list: Item[] }) {
  const featured = cat === "lens-motion" ? list.find((i) => i.videoId === "V-R2m1H4NFk") : undefined;
  const rest = useMemo(() => list.filter((i) => i !== featured), [list, featured]);
  const groups = useMemo(() => {
    if (cat !== "showtime") return [];
    const m = new Map<string, Item[]>();
    rest.forEach((i) => {
      const k = i.client ?? "Other";
      m.set(k, [...(m.get(k) ?? []), i]);
    });
    return [...m.entries()];
  }, [cat, rest]);

  const order = cat === "showtime" ? groups.flatMap(([, g]) => g) : rest;
  const [openId, setOpenId] = useState<string | null>(null);
  const open = order.find((i) => i.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback(
    (d: 1 | -1) =>
      setOpenId((cur) => {
        const n = order.findIndex((x) => x.id === cur);
        return order[(n + d + order.length) % order.length].id;
      }),
    [order],
  );
  const { count, sentinel, more } = useInfinite(cat === "showtime" ? groups.length : rest.length);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      {featured && (
        <div className="featured">
          <div className="featFrame">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${featured.videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={itemAlt(featured)}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button className="featPlay" onClick={() => setPlaying(true)} aria-label={`Play ${itemAlt(featured)}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={itemImage(featured, "full")} alt="" />
                <span className="play big" aria-hidden />
              </button>
            )}
          </div>
          <p className="cap">
            <b>{featured.client}</b>
            <em>{featured.title}</em>
          </p>
        </div>
      )}

      {cat === "showtime" ? (
        <div className="events">
          {groups.slice(0, count).map(([client, g]) => (
            <section key={client} className="event">
              <div className="eventTxt">
                <h2 className="display">{client}</h2>
                <p>{g.map((x) => x.title).join(" · ")}</p>
              </div>
              <div className="eventImgs">
                {g.map((it) => (
                  <Tile key={it.id} it={it} onOpen={() => setOpenId(it.id)} crop="4 / 3" />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className={cat === "lens-motion" ? "gridLM" : "masonry"}>
          {rest.slice(0, count).map((it) => (
            <Tile key={it.id} it={it} onOpen={() => setOpenId(it.id)} crop={cat === "lens-motion" ? "16 / 9" : undefined} />
          ))}
        </div>
      )}
      {more && (
        <div ref={sentinel} className="loadingMore" aria-live="polite">
          Loading more…
        </div>
      )}
      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
