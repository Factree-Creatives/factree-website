import Link from "next/link";
import { contact } from "@/data/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="footIn">
        <div className="footTop">
          <h2>
            Got an idea?
            <br />
            <a href={`mailto:${contact.email}`}>Let’s talk.</a>
          </h2>
          <div className="footCols">
            <div>
              <h3>Say hello</h3>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            </div>
            <div>
              <h3>Visit</h3>
              <p>
                {contact.address[0]}
                <br />
                {contact.address[1]}
              </p>
            </div>
            <div>
              <h3>Follow</h3>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={contact.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={contact.youtube} target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div className="footBase">
          <span>© {new Date().getFullYear()} Factree Creatives, Singapore</span>
          <Link href="/works">What we do</Link>
        </div>
      </div>
    </footer>
  );
}
