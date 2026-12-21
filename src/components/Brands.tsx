import { brands } from "@/data/content";
import dims from "@/data/brands.json";

const D = dims as Record<string, { w: number; h: number }>;

/** Logos differ a lot in shape, so size by aspect ratio to keep them visually even. */
function logoHeight(id: string) {
  const { w, h } = D[id];
  const a = w / h;
  if (a > 5) return 24;
  if (a > 3) return 32;
  if (a > 2) return 40;
  return 54;
}

export default function Brands() {
  return (
    <section className="brands rv" aria-labelledby="brandsH">
      <div className="wrap">
        <h2 id="brandsH" className="eyebrow">
          We’re honoured to be trusted by these brands
        </h2>
        <ul className="brandGrid">
          {brands.map((b) => (
            <li key={b.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brands/${b.id}.webp`} alt={b.name} height={logoHeight(b.id)} style={{ height: logoHeight(b.id) }} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
