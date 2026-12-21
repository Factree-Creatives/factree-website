import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Brands from "@/components/Brands";
import Reveal from "@/components/Reveal";
import { categories, coverIds, itemById, itemImage, itemsIn } from "@/data/content";

export const metadata: Metadata = {
  title: "What we do",
  description: "Graphic design and copywriting, video and photography, and events by Factree Creatives, Singapore.",
};

export default function Works() {
  return (
    <>
      <Header />
      <main className="page">
        <div className="wrap">
          <h1>What we do</h1>
          <div className="catRows">
            {categories.map((c, n) => (
              <Link key={c.id} href={`/works/${c.id}`} className="catRow">
                <span className="num">0{n + 1}</span>
                <div className="catRowTxt">
                  <h2>{c.name}</h2>
                  <p>{c.blurb}</p>
                  <span className="count">
                    {itemsIn(c.id).length} pieces <i aria-hidden>→</i>
                  </span>
                </div>
                <div className="catRowImgs">
                  {coverIds[c.id].slice(0, 3).map((id) => {
                    const it = itemById(id)!;
                    // eslint-disable-next-line @next/next/no-img-element
                    return <img key={id} src={itemImage(it, "card")} alt="" loading="lazy" />;
                  })}
                </div>
              </Link>
            ))}
          </div>
        </div>
        <Brands />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
