"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { categories, coverIds, itemById, itemImage, itemsIn } from "@/data/content";

/** Three big category links. On desktop a preview image follows the cursor over each row. */
export default function CategoryRows() {
  const [hover, setHover] = useState<string | null>(null);
  const float = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    if (float.current) float.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  };

  return (
    <div className="catList" onMouseMove={move} onMouseLeave={() => setHover(null)}>
      {categories.map((c, n) => (
        <Link key={c.id} href={`/works/${c.id}`} className="catLink" onMouseEnter={() => setHover(c.id)}>
          <span className="catNum">0{n + 1}</span>
          <span className="catName">{c.name}</span>
          <span className="catSub">
            {c.blurb}
            <b>
              {itemsIn(c.id).length} pieces <i aria-hidden>→</i>
            </b>
          </span>
        </Link>
      ))}
      <div className={`catFloat${hover ? " on" : ""}`} ref={float} aria-hidden>
        {categories.map((c) => {
          const it = itemById(coverIds[c.id][0])!;
          // eslint-disable-next-line @next/next/no-img-element
          return <img key={c.id} src={itemImage(it, "card")} alt="" className={hover === c.id ? "on" : ""} />;
        })}
      </div>
    </div>
  );
}
