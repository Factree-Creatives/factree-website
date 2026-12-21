"use client";

import { useEffect, useState } from "react";

const STEPS: [number, string][] = [
  [0, "Plugging in the ring light"],
  [12, "Untangling 46 metres of HDMI cable"],
  [27, "Bribing the projector with kopi"],
  [26, "Oops. Client changed the brief"],
  [58, "Teaching the drone some manners"],
  [71, "Renaming final_FINAL_v7.png"],
  [88, "Hiding the gaffer tape from the venue manager"],
  [99, "Waiting for client approval"],
  [100, "Approved. Small team, loud work."],
];
const KEY = "fc-intro-seen";

/** Quirky intro shown once per visit. At 100% the black screen lifts like a curtain onto the homepage. */
export default function Loader() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"run" | "lift" | "gone">("run");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    if (seen || still) {
      later(() => setPhase("gone"), 0);
    } else {
      let t = 0;
      STEPS.forEach((_, n) => {
        later(() => setI(n), t);
        t += n === 7 ? 2200 : 780;
      });
      later(() => setPhase("lift"), t + 350);
      later(() => setPhase("gone"), t + 1400);
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "gone") return null;
  const [pct, msg] = STEPS[i];
  const done = pct === 100;

  return (
    <div className={`loader${phase === "lift" ? " lift" : ""}`} role="status" aria-live="polite" aria-label={`Loading, ${pct}%`}>
      <div className="ldIn">
        <div className="ldTop">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ldLogo" src="/logo-white.webp" alt="" width={377} height={240} />
          <span className="ldPct display">{String(pct).padStart(3, "0")}%</span>
        </div>
        <div className="ldBar">
          <i style={{ width: `${pct}%` }} />
        </div>
        <p className="ldMsg">
          {msg}
          {!done && <span className="ldDots">…</span>}
        </p>
      </div>
      <button type="button" className="ldSkip" onClick={() => setPhase("lift")}>
        Skip intro
      </button>
    </div>
  );
}
