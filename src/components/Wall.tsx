"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { categories, itemAlt, itemImage, items, slogan, type CategoryId, type Item } from "@/data/content";
import Header from "./Header";
import Overlay from "./Overlay";

type Filter = "all" | CategoryId;
type Pos = { x: number; y: number; r: number; w: number; imgH: number };
type Layout = { pos: Record<string, Pos>; W: number; H: number };

const PAD = 150;
const CAP_H = 46;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function makeLayout(list: Item[], cols: number, colW: number, gap: number, seed: number, jitter: number): Layout {
  const cardW = colW + 12;
  const heights = Array<number>(cols).fill(0);
  const order = [...list].sort((a, b) => hash(a.id + seed) - hash(b.id + seed));
  const pos: Record<string, Pos> = {};
  for (const it of order) {
    const ratio = clamp(it.h / it.w, 0.56, 1.9);
    const imgH = Math.round(colW * ratio);
    const h = imgH + 6 + CAP_H;
    let c = 0;
    for (let i = 1; i < cols; i++) if (heights[i] < heights[c]) c = i;
    pos[it.id] = {
      x: PAD + c * (cardW + gap) + (hash(it.id + seed + "x") - 0.5) * jitter * 2,
      y: PAD + heights[c] + (hash(it.id + seed + "y") - 0.5) * jitter * 2,
      r: (hash(it.id + seed + "r") - 0.5) * 5,
      w: cardW,
      imgH,
    };
    heights[c] += h + gap;
  }
  return { pos, W: PAD * 2 + cols * (cardW + gap) - gap, H: PAD * 2 + Math.max(...heights) - gap };
}

const PRE_LINES = ["Small team.", "Loud work.", "Unpacking…"];

/** Media query as external store: false on the server and during hydration, live afterwards. */
function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export default function Wall() {
  const [filter, setFilter] = useState<Filter>("all");
  const [seed, setSeed] = useState(7);
  const [openId, setOpenId] = useState<string | null>(null);
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const [drag, setDrag] = useState<{ id: string; tilt: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [preLine, setPreLine] = useState(0);
  const compact = useMedia("(max-width: 719px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const [grabbing, setGrabbing] = useState(false);
  const [cursor, setCursor] = useState("");
  const [touched, setTouched] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pan = useRef({ x: 0, y: 0 });
  const bounds = useRef({ W: 0, H: 0 });
  const raf = useRef<number | null>(null);
  const glideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const colW = compact ? 168 : 268;
  const gap = compact ? 14 : 26;

  const visible = useMemo(() => (filter === "all" ? items : items.filter((i) => i.cats.includes(filter))), [filter]);

  const allLayout = useMemo(
    () => makeLayout(items, compact ? 5 : 8, colW, gap, seed, compact ? 8 : 14),
    [compact, colW, gap, seed],
  );
  const filtLayout = useMemo(() => {
    if (filter === "all") return null;
    const cols = clamp(Math.round(Math.sqrt(visible.length * 0.9)), 2, compact ? 3 : 5);
    const l = makeLayout(visible, cols, colW, gap, seed, compact ? 6 : 10);
    // centre the filtered set inside the wide "all" world so it sits mid-screen
    const shift = Math.max(0, (allLayout.W - l.W) / 2);
    for (const k of Object.keys(l.pos)) l.pos[k].x += shift;
    return { ...l, W: Math.max(l.W + shift, allLayout.W) };
  }, [filter, visible, compact, colW, gap, seed, allLayout]);

  const active = filtLayout ?? allLayout;
  useLayoutEffect(() => {
    bounds.current = { W: active.W, H: active.H };
  }, [active]);

  /* ---------- pan helpers ---------- */
  const clampPan = useCallback((x: number, y: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const { W, H } = bounds.current;
    return {
      x: W <= vw ? (vw - W) / 2 : clamp(x, vw - W, 0),
      y: H <= vh ? 0 : clamp(y, vh - H, 0),
    };
  }, []);

  const applyPan = useCallback(() => {
    if (worldRef.current) worldRef.current.style.transform = `translate3d(${pan.current.x}px, ${pan.current.y}px, 0)`;
  }, []);

  /** Turn the slow "glide" transition on for a moment (layout changes, arrow keys). Pure DOM, no re-render. */
  const glideFor = useCallback((ms: number) => {
    const el = worldRef.current;
    if (!el) return;
    el.classList.add("glide");
    if (glideTimer.current) clearTimeout(glideTimer.current);
    glideTimer.current = setTimeout(() => el.classList.remove("glide"), ms);
  }, []);
  const glideOff = useCallback(() => {
    if (glideTimer.current) clearTimeout(glideTimer.current);
    worldRef.current?.classList.remove("glide");
  }, []);

  const stopInertia = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  const startInertia = useCallback(
    (vx: number, vy: number) => {
      stopInertia();
      const step = () => {
        vx *= 0.94;
        vy *= 0.94;
        const next = clampPan(pan.current.x + vx, pan.current.y + vy);
        pan.current = next;
        applyPan();
        if (Math.abs(vx) > 0.15 || Math.abs(vy) > 0.15) raf.current = requestAnimationFrame(step);
        else raf.current = null;
      };
      raf.current = requestAnimationFrame(step);
    },
    [applyPan, clampPan],
  );

  /* ---------- mount / environment ---------- */
  useEffect(() => {
    const t1 = setInterval(() => setPreLine((n) => Math.min(n + 1, PRE_LINES.length - 1)), 550);
    const t2 = setTimeout(() => setReady(true), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 200 : 1750);
    return () => {
      clearInterval(t1);
      clearTimeout(t2);
    };
  }, []);

  // re-centre whenever the layout changes
  useEffect(() => {
    glideFor(950);
    const vw = window.innerWidth;
    pan.current = clampPan((vw - bounds.current.W) / 2, 0);
    applyPan();
  }, [filter, compact, seed, clampPan, applyPan, glideFor]);

  // wheel / trackpad panning and keyboard
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (openId) return;
      e.preventDefault();
      setTouched(true);
      stopInertia();
      glideOff();
      pan.current = clampPan(pan.current.x - e.deltaX, pan.current.y - e.deltaY);
      applyPan();
    };
    const onKey = (e: KeyboardEvent) => {
      if (openId) return;
      const k: Record<string, [number, number]> = { ArrowLeft: [160, 0], ArrowRight: [-160, 0], ArrowUp: [0, 160], ArrowDown: [0, -160] };
      const d = k[e.key];
      if (!d) return;
      glideFor(700);
      pan.current = clampPan(pan.current.x + d[0], pan.current.y + d[1]);
      applyPan();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [openId, clampPan, applyPan, glideFor, glideOff]);

  // custom cursor
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const card = (e.target as HTMLElement | null)?.closest?.("[data-card]") as HTMLElement | null;
      setCursor(card ? (card.dataset.kind === "video" ? "Play" : "View") : "");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  /* ---------- background pan ---------- */
  const onBgDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-card]") || (e.target as HTMLElement).closest("button")) return;
    setTouched(true);
    stopInertia();
    glideOff();
    setGrabbing(true);
    const start = { x: e.clientX, y: e.clientY, px: pan.current.x, py: pan.current.y };
    let last = { x: e.clientX, y: e.clientY, t: performance.now() };
    let vx = 0;
    let vy = 0;
    const move = (ev: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - last.t);
      vx = vx * 0.6 + (((ev.clientX - last.x) / dt) * 16) * 0.4;
      vy = vy * 0.6 + (((ev.clientY - last.y) / dt) * 16) * 0.4;
      last = { x: ev.clientX, y: ev.clientY, t: now };
      pan.current = clampPan(start.px + ev.clientX - start.x, start.py + ev.clientY - start.y);
      applyPan();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setGrabbing(false);
      if (!reduced) startInertia(vx, vy);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  /* ---------- card drag / click ---------- */
  const onCardDown = (e: React.PointerEvent, it: Item) => {
    e.stopPropagation();
    setTouched(true);
    stopInertia();
    const base = offsets[it.id] ?? { x: 0, y: 0 };
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;
    let lastX = e.clientX;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      const tilt = clamp((ev.clientX - lastX) * 1.2, -14, 14);
      lastX = ev.clientX;
      setDrag({ id: it.id, tilt });
      setOffsets((o) => ({ ...o, [it.id]: { x: base.x + dx, y: base.y + dy } }));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      setDrag(null);
      if (!moved) setOpenId(it.id);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  /* ---------- controls ---------- */
  const chooseFilter = (f: Filter) => {
    setTouched(true);
    setOffsets({});
    setFilter(f);
  };
  const shuffle = () => {
    setTouched(true);
    setOffsets({});
    setSeed((s) => s + 1 + Math.floor(Math.random() * 40));
  };

  const open = openId ? items.find((i) => i.id === openId) ?? null : null;
  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenId((cur) => {
        const idx = visible.findIndex((i) => i.id === cur);
        if (idx < 0) return cur;
        return visible[(idx + dir + visible.length) % visible.length].id;
      });
    },
    [visible],
  );
  const close = useCallback(() => setOpenId(null), []);

  return (
    <>
      <Header />
      <div className="bgDots" aria-hidden />

      <div
        ref={rootRef}
        className={`wallRoot${grabbing ? " grabbing" : ""}${reduced ? " noMotion" : ""}`}
        onPointerDown={onBgDown}
      >
        <div ref={worldRef} className="world" style={{ width: active.W, height: active.H }}>
          {items.map((it, i) => {
            const inFilter = filter === "all" || it.cats.includes(filter);
            const p = (filtLayout && inFilter ? filtLayout.pos[it.id] : allLayout.pos[it.id]) ?? allLayout.pos[it.id];
            const o = offsets[it.id] ?? { x: 0, y: 0 };
            const dragging = drag?.id === it.id;
            const rot = dragging ? p.r + drag.tilt : p.r;
            return (
              <div
                key={it.id}
                data-card
                data-kind={it.kind}
                role="button"
                tabIndex={inFilter ? 0 : -1}
                aria-label={`${itemAlt(it)}${it.kind === "video" ? " (video)" : ""}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(it.id);
                  }
                }}
                onPointerDown={(e) => onCardDown(e, it)}
                className={`card${dragging ? " dragging" : ""}${inFilter ? "" : " hidden"}`}
                style={{
                  width: p.w,
                  transform: `translate3d(${p.x + o.x}px, ${p.y + o.y}px, 0) rotate(${rot}deg)${inFilter ? "" : " scale(.6)"}`,
                  zIndex: dragging ? 40 : 1 + Math.round(hash(it.id) * 20),
                  ["--i" as string]: i,
                }}
              >
                <div className={ready ? "cardIn" : "cardPre"} style={{ ["--i" as string]: i }}>
                  <div className="cardBody">
                    <div className="thumb" style={{ height: p.imgH }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={itemImage(it, "card")}
                        alt={itemAlt(it)}
                        width={p.w - 12}
                        height={p.imgH}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        onError={(e) => {
                          if (it.kind === "video") e.currentTarget.src = `https://i.ytimg.com/vi/${it.videoId}/mqdefault.jpg`;
                        }}
                      />
                      {it.kind === "video" && <span className="play" aria-hidden>▶</span>}
                    </div>
                    <div className="cap">
                      <b>{it.client ?? it.title}</b>
                      <span>{it.client ? it.title : "\u00a0"}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <h1 className={`slogan${touched ? " small" : ""}`} aria-label={slogan}>
        <span>Small team.</span>
        <span>Loud work.</span>
      </h1>
      <p className="hint">Drag the wall. Drag the work. Click to open.</p>

      <div className="controls" role="group" aria-label="Filter work">
        <button className="chip" aria-pressed={filter === "all"} onClick={() => chooseFilter("all")}>
          All
        </button>
        {categories.map((c) => (
          <button key={c.id} className="chip" aria-pressed={filter === c.id} onClick={() => chooseFilter(c.id)} title={c.sub}>
            {c.name}
          </button>
        ))}
        <button className="chip hot" onClick={shuffle}>
          Shuffle
        </button>
      </div>

      <div ref={cursorRef} className={`cursor${cursor ? " big" : ""}`} aria-hidden>
        {cursor}
      </div>

      <div className={`pre${ready ? " done" : ""}`} aria-hidden={ready}>
        <div className="preInner">
          <div className="preLine">{PRE_LINES[preLine]}</div>
          <div className="preBar">
            <i />
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.cardPre{opacity:1!important}.pre{display:none}`}</style>
      </noscript>

      {open && <Overlay item={open} onClose={close} onStep={step} />}
    </>
  );
}
