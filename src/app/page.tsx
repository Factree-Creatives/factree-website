import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import WorkTiles from "@/components/WorkTiles";
import CategoryRows from "@/components/CategoryRows";
import Brands from "@/components/Brands";
import Reveal from "@/components/Reveal";
import { itemById, itemImage, statementChip } from "@/data/content";

function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="w" style={{ ["--i" as string]: from + i }}>
            {w}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const chip = itemById(statementChip.itemId)!;
  return (
    <>
      <Header floating />
      <main>
        <Hero />

        <section className="statement">
          <div className="wrap">
            <h1 className="display big rv">
              <Words text="Small team." />
              <span className="pill w" style={{ ["--i" as string]: 2 }} aria-hidden>
                {statementChip.reel ? (
                  <video src={statementChip.reel} autoPlay muted loop playsInline />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={itemImage(chip, "card")} alt="" />
                )}
              </span>{" "}
              <Words text="Loud work." from={3} />
            </h1>
            <p className="stmtSub rv">
              A full-service creative agency in Singapore. Design, copy, video, photo and events for technology,
              healthcare, automotive and lifestyle brands.
            </p>
          </div>
        </section>

        <section className="work">
          <div className="wrap">
            <div className="secHead rv">
              <h2 className="display">Work</h2>
              <Link href="/works" className="lnk">
                View all work
              </Link>
            </div>
            <WorkTiles />
          </div>
        </section>

        <section className="cats">
          <div className="wrap">
            <div className="secHead rv">
              <h2 className="display">What we do</h2>
              <Link href="/works" className="lnk">
                All categories
              </Link>
            </div>
            <CategoryRows />
          </div>
        </section>

        <Brands />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
