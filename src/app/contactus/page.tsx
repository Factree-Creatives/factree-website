import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { contact } from "@/data/content";

export const metadata: Metadata = {
  title: "Come say hello!",
  description: "Contact Factree Creatives in Singapore: sales@factreesg.com, +65 9105 7223.",
};

export default function Contact() {
  return (
    <>
      <Header />
      <main className="page"><div className="wrap">
        <h1 className="display">Let’s make an impact together.</h1>
        <div className="contactGrid">
          <div>
            <h2>Email</h2>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <h2>Phone</h2>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          </div>
          <div>
            <h2>Locate us</h2>
            <p>
              Singapore
              <br />
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </p>
          </div>
        </div>
      </div></main>
      <Footer />
    </>
  );
}
