import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryTiles from "@/components/CategoryTiles";
import Lightbox from "@/components/Lightbox";
import Brands from "@/components/Brands";
import Reveal from "@/components/Reveal";
import { categories, featuredIds, itemById, type Item } from "@/data/content";

export default function Home() {
  const featured = featuredIds.map((id) => itemById(id)).filter((i): i is Item => !!i);
  const tags = Object.fromEntries(featured.map((i) => [i.id, categories.find((c) => c.id === i.cats[0])?.name ?? ""]));

  return (
    <>
      <Header />
      <main className="home">
        <section className="hero">
          <div className="wrap heroGrid">
            <h1>
              Small team.
              <br />
              <span>Loud work.</span>
            </h1>
            <p className="heroSub">
              Full-service creative agency in Singapore. Design, copy, video, photo and events for technology,
              healthcare, automotive and lifestyle brands.
            </p>
          </div>
          <div className="wrap">
            <CategoryTiles />
          </div>
        </section>

        <section className="featured rv">
          <div className="wrap">
            <div className="secHead">
              <h2>Selected work</h2>
              <Link href="/works" className="more">
                View all work <i aria-hidden>→</i>
              </Link>
            </div>
            <Lightbox list={featured} mode="featured" tags={tags} />
          </div>
        </section>

        <Brands />

        <section className="statement rv">
          <div className="wrap">
            <h2>We create impactful stories.</h2>
            <div className="stmtRow">
              <p>
                An independent content development agency for technology, automotive and lifestyle brands. Whether you
                have a team of marketers or are a 3-man band, we want to build your business with you.
              </p>
              <div className="stmtLinks">
                <Link href="/aboutus" className="btn light">
                  What are we
                </Link>
                <Link href="/contactus" className="btn solid">
                  Come say hello!
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
