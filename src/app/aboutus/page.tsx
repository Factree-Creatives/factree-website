import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "What are we",
  description:
    "Independent content development agency in Singapore specialising in technology, automotive and lifestyle brands.",
};

export default function About() {
  return (
    <>
      <Header />
      <main className="page"><div className="wrap">
        <h1 className="display">We create impactful stories.</h1>
        <p className="lede">
          We are an independent content development agency specialising in technology, automotive and lifestyle brands.
          What we do covers copywriting, marketing collateral design, video production, photography, animation, and the
          production of custom prints to meet your campaign needs.
        </p>
        <div className="trio">
          <div>
            <h2>Dream it.</h2>
            <p>
              Designing and branding your business can be tough without the right help. We provide complimentary
              consultation on how deliberate design can make all the difference for your business. With end-to-end service
              for marketing campaigns, we’ll work closely with you to turn your idea into reality.
            </p>
          </div>
          <div>
            <h2>Build it.</h2>
            <p>
              Building a business is never easy. Let us help you reach the right target audience through impactful and
              unique content creation. Whether you have a team of marketers or are a 3-man band, we want to build your
              business with you.
            </p>
          </div>
          <div>
            <h2>Grow it.</h2>
            <p>
              Want to boost sales? We think out of the box to convey your message and visualise your creative content.
              Reach new prospects with the right social media plan.
            </p>
          </div>
        </div>
      </div></main>
      <Footer />
    </>
  );
}
