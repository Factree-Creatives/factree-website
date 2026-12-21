"use client";

import { useEffect, useState } from "react";
import { heroSlides, itemById, itemImage } from "@/data/content";

const MS = 6500;

/** Full-screen reel. Plays an mp4 per slide when supplied; until then shows the still with a slow zoom. */
export default function Hero() {
  const slides = heroSlides.map((s) => ({ ...s, item: itemById(s.itemId)! })).filter((s) => s.item);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), MS);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  const cur = slides[i].item;

  return (
    <section className="hero" aria-label="Showreel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, n) => (
        <div key={s.itemId} className={`slide${n === i ? " on" : ""}`} aria-hidden={n !== i}>
          {s.reel ? (
            <video src={s.reel} poster={itemImage(s.item, "full")} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={itemImage(s.item, "full")} alt="" fetchPriority={n === 0 ? "high" : "auto"} />
          )}
        </div>
      ))}
      <div className="heroShade" />
      <p className="heroCap" aria-live="polite">
        <b>{cur.client}</b> {cur.title}
      </p>
      <div className="dots" role="tablist" aria-label="Choose slide">
        {slides.map((s, n) => (
          <button key={s.itemId} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)}>
            <i style={{ animationDuration: `${MS}ms`, animationPlayState: paused ? "paused" : "running" }} key={`${n}-${i}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
