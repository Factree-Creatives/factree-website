import { brands } from "@/data/content";
import dims from "@/data/brands.json";

const D = dims as Record<string, { w: number; h: number }>;

/** Logos differ a lot in shape, so size by aspect ratio to keep them visually even. */
function logoHeight(id: string) {
  const a = D[id].w / D[id].h;
  if (a > 5) return 22;
  if (a > 3) return 30;
  if (a > 2) return 38;
  return 52;
}

export default function Brands() {
  return (
    <section className="brands" aria-labelledby="brandsH">
      <div className="wrap">
        <div className="secHead rv">
          <h2 id="brandsH" className="display">Trusted by</h2>
          <p className="secNote">We’re honoured to work with these brands.</p>
        </div>
        <ul className="brandGrid rv">
          {brands.map((b) => (
            <li key={b.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brands/${b.id}.webp`} alt={b.name} style={{ height: logoHeight(b.id) }} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
