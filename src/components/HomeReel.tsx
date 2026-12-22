"use client";

import { useEffect, useRef, useState } from "react";

/** Full-screen muted showreel behind the homepage, with a pause control (moving content longer than 5 s needs one). */
export default function HomeReel() {
  const v = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && v.current) {
      v.current.pause();
      setTimeout(() => setPaused(true), 0);
    }
  }, []);

  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <video
        ref={v}
        className="homeReel"
        src="/reel/showreel-v3b-720.mp4"
        poster="/reel/poster-v3.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Factree Creatives showreel"
      />
      <button type="button" className="reelBtn" onClick={toggle} aria-pressed={paused}>
        {paused ? "Play reel" : "Pause reel"}
      </button>
    </>
  );
}
