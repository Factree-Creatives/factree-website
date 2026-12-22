"use client";

import { useEffect } from "react";
import { categories, itemAlt, itemImage, type Item } from "@/data/content";

type Props = {
  item: Item;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
};

export default function Overlay({ item, onClose, onStep }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  const catNames = item.cats.map((c) => categories.find((x) => x.id === c)?.name).filter(Boolean);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={itemAlt(item)} onClick={onClose}>
      <button className="chip ovClose" onClick={onClose} aria-label="Close">
        Close (Esc)
      </button>
      <div className={`ovMedia${item.h > item.w * 1.9 ? " tall" : ""}`} onClick={(e) => e.stopPropagation()}>
        {item.kind === "video" ? (
          <div className="frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={itemAlt(item)}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.id} src={itemImage(item, "full")} alt={itemAlt(item)} />
        )}
      </div>
      <div className="ovBar" onClick={(e) => e.stopPropagation()}>
        <div>
          <div className="ovTitle">{item.kind === "image" ? item.client : item.title}</div>
          <div className="ovMeta">{[item.kind === "image" ? item.title : item.client, catNames.join(" / ")].filter(Boolean).join("  ·  ")}</div>
        </div>
        <div className="ovBtns">
          <button className="chip" onClick={() => onStep(-1)} aria-label="Previous">
            ←
          </button>
          <button className="chip" onClick={() => onStep(1)} aria-label="Next">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
