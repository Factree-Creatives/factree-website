"use client";

import { useCallback, useState } from "react";
import { itemAlt, itemImage, type Item } from "@/data/content";
import Overlay from "./Overlay";

type Props = {
  list: Item[];
  /** `tag` shows the first category name under each tile (homepage), `ratio` crops to a fixed shape. */
  mode: "featured" | "masonry";
  tags?: Record<string, string>;
};

/** A set of work tiles that open in a full-screen viewer with prev/next. */
export default function Lightbox({ list, mode, tags }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = list.find((i) => i.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenId((cur) => {
        const i = list.findIndex((x) => x.id === cur);
        return i < 0 ? cur : list[(i + dir + list.length) % list.length].id;
      });
    },
    [list],
  );

  return (
    <>
      <div className={mode === "featured" ? "featGrid" : "masonry"}>
        {list.map((i) => (
          <button
            key={i.id}
            className="work"
            onClick={() => setOpenId(i.id)}
            aria-label={`${itemAlt(i)}${i.kind === "video" ? " (video)" : ""}`}
          >
            <div className={`workImg${mode === "featured" ? " crop" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={itemImage(i, "card")} alt="" loading="lazy" />
              {i.kind === "video" && <span className="play" aria-hidden />}
            </div>
            <div className="cap">
              <span>
                <b>{i.client ?? i.title}</b>
                <em>{i.client ? i.title : "\u00a0"}</em>
              </span>
              {tags && <small>{tags[i.id]}</small>}
            </div>
          </button>
        ))}
      </div>
      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
