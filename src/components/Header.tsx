"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { nav } from "@/data/content";
import Clock from "./Clock";

const touchQuery = "(hover: none), (max-width: 760px)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(touchQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/**
 * The menu card. Desktop: only the logo shows; hovering (or tabbing into) the card slides the links open to the right.
 * Touch / small screens: tapping the logo drops the menu down; tapping again closes it.
 * `home` floats mid-left over the showreel; `page` sits in the top-left corner of inner pages.
 */
export default function Header({ placement = "page" }: { placement?: "home" | "page" }) {
  const path = usePathname();
  const touch = useSyncExternalStore(subscribe, () => window.matchMedia(touchQuery).matches, () => false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const here = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo-black.webp" alt="Factree Creatives" width={377} height={240} />
  );

  return (
    <nav ref={ref} className={`mc mc-${placement}${open ? " open" : ""}${touch ? " touch" : ""}`} aria-label="Main">
      {touch ? (
        <button type="button" className="mcLogo" aria-expanded={open} aria-controls="mc-links" onClick={() => setOpen((o) => !o)}>
          {logo}
          <span className="mcCaret" aria-hidden>
            {open ? "✕" : "↓"}
          </span>
          <span className="sr">{open ? "Close menu" : "Open menu"}</span>
        </button>
      ) : (
        <Link href="/" className="mcLogo" aria-label="Factree Creatives, home">
          {logo}
        </Link>
      )}
      <div className="mcLinks" id="mc-links">
        {touch && (
          <Link href="/" onClick={() => setOpen(false)} aria-current={path === "/" ? "page" : undefined}>
            Home
          </Link>
        )}
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={here(n.href)} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        {!touch && (
          <span className="mcClock">
            SG <Clock />
          </span>
        )}
      </div>
    </nav>
  );
}
