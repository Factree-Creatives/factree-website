import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Words of flattery",
  description: "What customers say about working with Factree Creatives.",
};

const quotes = [
  {
    q: "The team at Factree understands what is required right from the start. They seem to approach creative work differently, providing new perspectives that is always centered around our customers and not just our product, making our campaign more relatable. I’ve since recommended them to the rest of my departments and my boss likes them because they are cost effective as well.",
    by: "DA, Professional services",
  },
  {
    q: "Effective service given by the team. Approached them with an issue a few months back and what they have given us was beyond just excellent printing. Their dedication and eye for details have helped us find solutions to improve my flow of operations and benefited my staff and clients.",
    by: "Jeremy Shaun, Healthcare service provider",
  },
  {
    q: "Nice photos taken for mooncake posters, and able to develop banners of varying needs. To consider the use of animation for better results. Able to assimilate requirements and feedback from brand effectively to produce a nice product video. The PR kit for social media influencers is very presentable. Hardworking and responsive team. Looking forward to more collaborations in the new year.",
    by: "Dr. Joe, Chocolatier",
  },
  {
    q: "All my prints quality are well printed with good and efficient customer services provided throughout the whole design and printing process. Highly recommended for all to trust all your big day/projects prints to them for high quality and affordable end product!",
    by: "Caroline Liew",
  },
  { q: "Highly recommended! Good quality, reasonable price n awesome service.", by: "Jia Jun, Logistics" },
  {
    q: "After having worked on my wedding invitation suite for months - finalising the design and colors, I was left to find a printer that I can trust. And I am reaaaaally really thankful I found Factree Design & Print! They listened to my concerns and even met up with me to advise me on the materials and pricing. Easy, fast, reliable, affordable & trustworthy. Thank you, Factree!!",
    by: "Irna Yanty, newly wed",
  },
];

export default function Reviews() {
  return (
    <>
      <Header />
      <main className="page"><div className="wrap">
        <h1 className="display">Things customers say to get a discount.</h1>
        <p className="lede">Unedited. Mostly.</p>
        <div className="quotes">
          {quotes.map((x) => (
            <blockquote key={x.by}>
              {x.q}
              <cite>{x.by}</cite>
            </blockquote>
          ))}
        </div>
      </div></main>
      <Footer />
    </>
  );
}
