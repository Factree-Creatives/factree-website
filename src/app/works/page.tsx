import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryRows from "@/components/CategoryRows";
import Brands from "@/components/Brands";
import Reveal from "@/components/Reveal";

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
          <h1 className="display">What we do</h1>
          <p className="lede">Three ways we make brands louder. Pick one to see the work.</p>
          <CategoryRows />
        </div>
        <Brands />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
