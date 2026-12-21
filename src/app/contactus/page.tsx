import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/data/content";

export const metadata: Metadata = {
  title: "Come say hello!",
  description: "Contact Factree Creatives in Singapore: sales@factreesg.com, +65 9105 7223.",
};

export default function Contact() {
  const q = encodeURIComponent(contact.address.join(", "));
  return (
    <>
      <Header />
      <main className="page">
        <div className="wrap">
          <h1 className="display">
            Got an idea?
            <br />
            <span className="hot">Let’s talk.</span>
          </h1>
          <div className="contactGrid">
            <ContactForm />
            <div className="office">
              <p className="display officeCode">SG</p>
              <p>
                {contact.address[0]}
                <br />
                {contact.address[1]}
              </p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              <iframe
                className="map"
                title="Map of 116 Changi Road, Singapore"
                src={`https://www.google.com/maps?q=${q}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a className="lnk" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
