"use client";

import { useCallback, useState } from "react";
import { itemAlt, itemById, itemImage, workPicks, type Item } from "@/data/content";
import Overlay from "./Overlay";

/** Four big work tiles: full, half, half, full. Click opens the viewer (videos play there). */
const list = workPicks.map((id) => itemById(id)).filter((i): i is Item => !!i);

export default function WorkTiles() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = list.find((i) => i.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback(
    (d: 1 | -1) =>
      setOpenId((cur) => {
        const n = list.findIndex((x) => x.id === cur);
        return list[(n + d + list.length) % list.length].id;
      }),
    [],
  );

  return (
    <>
      <div className="tiles">
        {list.map((it, n) => (
          <button key={it.id} className={`wt${n === 0 || n === 3 ? " wide" : ""}`} onClick={() => setOpenId(it.id)} aria-label={`${itemAlt(it)}${it.kind === "video" ? " (video)" : ""}`}>
            <div className="wtImg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={itemImage(it, "full")} alt="" loading="lazy" />
              {it.kind === "video" && <span className="play" aria-hidden />}
            </div>
            <span className="wtCap">
              <b>{it.client}</b>
              <em>{it.title}</em>
            </span>
          </button>
        ))}
      </div>
      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
