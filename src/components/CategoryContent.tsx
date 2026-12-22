"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { itemAlt, itemImage, type Item, type Section } from "@/data/content";
import Overlay from "./Overlay";

const BATCH = 24;

/** Shows `count` items and adds another batch whenever the sentinel scrolls into view. */
function useInfinite(total: number) {
  const [count, setCount] = useState(Math.min(BATCH, total));
  const [el, sentinel] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!el || count >= total) return;
    const io = new IntersectionObserver(
      (es) => es.some((e) => e.isIntersecting) && setCount((c) => Math.min(c + BATCH, total)),
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el, count, total]);
  return { count, sentinel, more: count < total };
}

function VideoTile({ it, onOpen }: { it: Item; onOpen: () => void }) {
  return (
    <button className="tile" onClick={onOpen} aria-label={`${itemAlt(it)} (video)`}>
      <span className="tileImg" style={{ aspectRatio: "16 / 9" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={itemImage(it, "card")} alt="" loading="lazy" className="cover" />
        <span className="play" aria-hidden />
      </span>
      <span className="cap">
        <b>{it.client ?? it.title}</b>
        <em>{it.client ? it.title : "\u00a0"}</em>
      </span>
    </button>
  );
}

/** Very tall or wide pieces are cropped in the grid and shown whole when opened. */
function ImageTile({ it, label, onOpen }: { it: Item; label: string; onOpen: () => void }) {
  const ar = Math.min(2.2, Math.max(0.6, it.w / it.h));
  return (
    <button className="tile" onClick={onOpen} aria-label={label} style={{ "--ar": ar.toFixed(3) } as CSSProperties}>
      <span className="tileImg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={itemImage(it, "card")} alt="" loading="lazy" className="cover top" />
      </span>
    </button>
  );
}

export default function CategoryContent({ sections, featuredId }: { sections: Section[]; featuredId?: string }) {
  const all = useMemo(() => sections.flatMap((s) => s.items), [sections]);
  const featured = all.find((i) => i.id === featuredId);
  const order = useMemo(() => all.filter((i) => i !== featured), [all, featured]);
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
  const { count, sentinel, more } = useInfinite(order.length);
  const [playing, setPlaying] = useState(false);
  const shown = useMemo(() => new Set(order.slice(0, count).map((i) => i.id)), [order, count]);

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

      {sections.map((s) => {
        const vis = s.items.filter((i) => shown.has(i.id));
        if (!vis.length) return null;
        const video = vis[0].kind === "video";
        return (
          <section key={s.title} className="sec">
            <div className="secT">
              <h2>{s.title}</h2>
              <p>{s.note}</p>
            </div>
            <div className={video ? "gridLM" : "just"}>
              {vis.map((it, n) =>
                video ? (
                  <VideoTile key={it.id} it={it} onOpen={() => setOpenId(it.id)} />
                ) : (
                  <ImageTile key={it.id} it={it} label={`${itemAlt(it)}, ${n + 1} of ${s.items.length}`} onOpen={() => setOpenId(it.id)} />
                ),
              )}
            </div>
          </section>
        );
      })}
      {more && (
        <div ref={sentinel} className="loadingMore" aria-live="polite">
          Loading more…
        </div>
      )}
      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
