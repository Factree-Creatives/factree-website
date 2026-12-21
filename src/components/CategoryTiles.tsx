import Link from "next/link";
import { categories, coverIds, itemAlt, itemById, itemImage, itemsIn } from "@/data/content";

/** Three category doors. Each tile slowly cross-fades through a few pieces from that category (CSS only). */
export default function CategoryTiles() {
  return (
    <nav className="cats" aria-label="Work categories">
      {categories.map((c, n) => {
        const covers = coverIds[c.id].map((id) => itemById(id)!).filter(Boolean);
        const total = itemsIn(c.id).length;
        return (
          <Link key={c.id} href={`/works/${c.id}`} className="tile">
            <div className="tileImg" style={{ ["--n" as string]: covers.length }}>
              {covers.map((it, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={it.id}
                  src={itemImage(it, "card")}
                  alt={i === 0 ? itemAlt(it) : ""}
                  style={{ animationDelay: `${i * 4 + n * 1.3}s` }}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
            <div className="tileTxt">
              <span className="num">0{n + 1}</span>
              <div>
                <h2>{c.name}</h2>
                <p>{c.sub}</p>
              </div>
              <span className="count">
                {total} pieces <i aria-hidden>→</i>
              </span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
