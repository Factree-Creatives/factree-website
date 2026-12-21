import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WorksGrid from "@/components/WorksGrid";

export const metadata: Metadata = {
  title: "What we do",
  description: "Graphic design and copywriting, video and photography, and events by Factree Creatives, Singapore.",
};

export default function Works() {
  return (
    <>
      <Header />
      <main className="page">
        <h1>What we do</h1>
        <WorksGrid />
      </main>
      <Footer />
    </>
  );
}
