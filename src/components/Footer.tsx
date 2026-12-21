import { contact } from "@/data/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap footRow">
        <nav aria-label="Social">
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={contact.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
        </nav>
        <span>
          © {new Date().getFullYear()} Factree Creatives · {contact.address.join(", ")}
        </span>
      </div>
    </footer>
  );
}
