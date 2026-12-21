import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "What are we",
  description:
    "Full-service creative agency in Singapore for technology, healthcare and automotive brands.",
};

export default function About() {
  return (
    <>
      <Header />
      <main className="page"><div className="wrap">
        <h1 className="display">One team, from first sketch to final bow.</h1>
        <p className="lede">
          Factree Creatives is a full-service creative agency in Singapore. We design, write, film, photograph and run
          events for technology, healthcare and automotive brands, all under one roof.
        </p>
        <div className="trio">
          <div>
            <h2>Dream it.</h2>
            <p>
              Tell us the problem, not just the brief. We’ll come back with ideas, a plan and an honest quote. The first
              chat is on us.
            </p>
          </div>
          <div>
            <h2>Build it.</h2>
            <p>
              Designers, writers, a video crew and a print shop in one team. One point of contact from the first sketch
              to the last mic check.
            </p>
          </div>
          <div>
            <h2>Grow it.</h2>
            <p>
              Work that keeps going after launch day: social content, video series, events, and reports that show what
              worked.
            </p>
          </div>
        </div>
        <p className="proof">
          Trusted by Singtel, SentinelOne, Trend Micro, NUH and more. 50 episodes of Roll Call for the nurses of TTSH.
        </p>
      </div></main>
      <Footer />
    </>
  );
}
