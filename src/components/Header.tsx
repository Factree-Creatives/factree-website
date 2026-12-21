"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { nav } from "@/data/content";
import Clock from "./Clock";

function subscribeScroll(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
}

/**
 * BBH-style nav card. On the homepage (`floating`) it sits mid-left over the hero as a grid of
 * links, then tucks into a small logo + menu card once you scroll. Inner pages always use the small card.
 */
export default function Header({ floating = false }: { floating?: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > window.innerHeight * 0.35 || window.innerWidth < 760,
    () => false,
  );
  const compact = !floating || scrolled;
  const here = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`navCard${compact ? " compact" : ""}`}>
        <Link href="/" className="navLogo" aria-label="Factree Creatives, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-black.webp" alt="Factree Creatives" width={377} height={240} />
        </Link>
        <nav className="navGrid" aria-label="Main" aria-hidden={compact}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={here(n.href)} tabIndex={compact ? -1 : 0}>
              {n.label}
            </Link>
          ))}
          <span className="navClock">
            SG <Clock />
          </span>
        </nav>
        <button className="navMenu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"}>
          <i />
          <i />
        </button>
      </header>

      <div id="menu" className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Menu">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
              <span>0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="menuFoot">
          Full-service creative agency · Singapore · <Clock />
        </p>
      </div>
    </>
  );
}
