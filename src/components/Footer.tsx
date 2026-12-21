import { contact } from "@/data/content";

export default function Footer() {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} Factree Creatives, Singapore</span>
      <span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}
      </span>
      <a href={contact.youtube} target="_blank" rel="noopener noreferrer">
        YouTube
      </a>
    </footer>
  );
}
