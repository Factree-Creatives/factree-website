import { contact } from "@/data/content";
import Clock from "./Clock";

export default function Footer() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address.join(", "))}`;
  return (
    <footer className="foot">
      <div className="wrap">
        <a className="footBig display" href={`mailto:${contact.email}`}>
          Got an idea?
          <br />
          <span>Let’s talk.</span>
        </a>

        <div className="office">
          <div className="officeCode display">SG</div>
          <div className="officeInfo">
            <p className="officeName">
              (SINGAPORE) <Clock />
            </p>
            <p>
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </p>
            <a href={map} target="_blank" rel="noopener noreferrer" className="lnk">
              View on map
            </a>
          </div>
          <div className="officeInfo">
            <p className="officeName">Say hello</p>
            <a href={`mailto:${contact.email}`} className="lnk">
              {contact.email}
            </a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="lnk">
              {contact.phone}
            </a>
          </div>
        </div>

        <div className="footBase">
          <nav aria-label="Social">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={contact.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </nav>
          <span>© {new Date().getFullYear()} Factree Creatives</span>
        </div>
      </div>
    </footer>
  );
}
