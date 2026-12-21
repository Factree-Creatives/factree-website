"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/data/content";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = nav.slice(0, -1);
  const cta = nav[nav.length - 1];
  const here = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);

  return (
    <header className="header">
      <div className="headerIn">
        <Link href="/" className="brand" aria-label="Factree Creatives, home" onClick={() => setOpen(false)}>
          <span className="wordmark">
            Factree
            <br />
            Creatives
          </span>
          <span className="descr">Full-service creative agency</span>
        </Link>
        <button className="menuBtn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {links.map((n) => (
            <Link key={n.href} href={n.href} aria-current={here(n.href)} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href={cta.href} className="cta" onClick={() => setOpen(false)}>
            {cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
