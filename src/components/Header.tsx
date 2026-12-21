"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/content";

export default function Header() {
  const path = usePathname();
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label="Factree Creatives, home">
        Factree
        <br />
        Creatives
      </Link>
      <nav className="nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
