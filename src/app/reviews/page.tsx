import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Words of flattery",
  description: "What customers say about working with Factree Creatives.",
};

const CDN = "https://images.squarespace-cdn.com/content/v1/602ceeadc643b55054f0a309";

const letters = [
  {
    q: "Joel and his team are reliable, creative, empathetic, and highly responsive. Their quick turnaround times, strong project ownership, and commitment to quality make them an excellent partner for any organisation seeking support in content creation, podcast production, video shoots, and social media development.",
    by: "Kimberley-Ann Tan",
    role: "Senior Staff Nurse and Creative Lead of Nurses of TTSH, Tan Tock Seng Hospital",
    img: `${CDN}/331cf4e7-ca6e-4be0-a7aa-59749601d69c/Screenshot+2026-02-10+at+9.20.48%E2%80%AFPM.png?format=1500w`,
    alt: "Testimonial email from Kimberley-Ann Tan, Tan Tock Seng Hospital, recommending Factree",
  },
  {
    q: "Working with Factree feels like having an extended arm of the marketing team. Their proactive approach, strategic thinking and reliability make them a valuable long-term partner that I would confidently recommend.",
    by: "Manager, Brand & Marketing",
    role: "CGS International",
    img: `${CDN}/232cd71e-eeec-40c6-a0bd-1d5454f5c3b5/Screenshot+2026-02-05+at+12.57.47%E2%80%AFAM.png?format=1500w`,
    alt: "Testimonial email from the Manager, Brand & Marketing at CGS International, recommending Factree",
  },
  {
    q: "Factree has demonstrated a strong ability to operate at scale, currently servicing the SentinelOne account across Asia Pacific and Europe, while maintaining consistency, quality, and responsiveness across regions.",
    by: "Senior Regional Marketing Manager",
    role: "SentinelOne",
    img: `${CDN}/9b40d07c-2471-4b56-848d-8900e776b7f0/Screenshot+2026-02-05+at+12.57.25%E2%80%AFAM.png?format=1500w`,
    alt: "Testimonial email from the Senior Regional Marketing Manager at SentinelOne, recommending Factree",
  },
  {
    q: "Deliverables were consistently submitted on schedule, often ahead of time, and with a strong attention to detail.",
    by: "Athirah Huda binti Alias",
    role: "Managing Director, Nuobei Tea Malaysia",
    img: `${CDN}/3bd722f2-6a55-4740-b173-292409ae921b/Screenshot+2026-02-09+at+12.37.46%E2%80%AFAM.png?format=1500w`,
    alt: "Letter of recommendation email from Athirah Huda binti Alias, Nuobei Tea Malaysia",
  },
];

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
        <div className="letters">
          {letters.map((l) => (
            <figure key={l.by + l.role} className="letter">
              <blockquote>
                {l.q}
                <cite>
                  {l.by}, {l.role}
                </cite>
              </blockquote>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.img} alt={l.alt} loading="lazy" width={640} height={560} />
              <figcaption>Screenshot of the original email</figcaption>
            </figure>
          ))}
        </div>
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
