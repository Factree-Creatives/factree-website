import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Muse",
  description: "A space where we express creativity without clients breathing down our necks.",
};

export default function Muse() {
  return (
    <>
      <Header />
      <main className="page"><div className="wrap">
        <h1 className="display">Good things must wait..</h1>
        <p className="lede">
          A space where we can express creativity without clients breathing down our necks. In the meanwhile, why not
          hypnotise yourself just because.
        </p>
        <div className="spiral" role="img" aria-label="A slowly spinning spiral" />
      </div></main>
      <Footer />
    </>
  );
}
