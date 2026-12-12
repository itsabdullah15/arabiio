"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./cards";
import { TONES } from "./FourThings";


type Item = { href: string; title: string; group: string; tone: "dark" | "light"; line: string; cta: string };


// Horizontal scroll-snap carousel: drag, swipe, arrow buttons, and a progress bar. Works in RTL too.
export default function ServiceCarousel({ items, prev, next, drag: dragLabel }: { items: Item[]; prev: string; next: string; drag: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false, lastX: 0, v: 0 });
  const chip = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.abs(el.scrollLeft) / max) : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * Math.max(320, el.clientWidth * 0.6), behavior: "smooth" });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch uses native swipe
    const el = track.current!;
    cancelAnimationFrame(raf.current);
    drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false, lastX: e.clientX, v: 0 };
    el.classList.add("is-dragging");
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    d.v = d.lastX - e.clientX;
    d.lastX = e.clientX;
    if (Math.abs(dx) > 5) d.moved = true;
    track.current!.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    d.down = false;
    if (d.moved) {
      el.dataset.drag = "1";
      setTimeout(() => delete el.dataset.drag, 120);
    }
    // glide on after release, then let scroll-snap settle
    let v = d.v * 1.6;
    const glide = () => {
      el.scrollLeft += v;
      v *= 0.93;
      if (Math.abs(v) > 0.5) raf.current = requestAnimationFrame(glide);
      else el.classList.remove("is-dragging");
    };
    glide();
  };
  const onHover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !chip.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    chip.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
  };

  return (
    <div className="svc-wrap relative" onPointerMove={onHover}>
      <div ref={chip} aria-hidden className="svc-chip pointer-events-none absolute start-0 top-0 z-10 hidden h-20 w-20 items-center justify-center rounded-full bg-ink text-xs font-bold uppercase text-white md:flex">
        {dragLabel}
      </div>
      <div
        ref={track}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onPointerCancel={onUp}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            drag.current.moved = false;
          }
        }}
        className="svc-track flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))", scrollPaddingInline: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))" }}
      >
        {items.map((it, i) => (
          (() => {
            const shapeIdx = i % 4;
            const t = TONES[(shapeIdx + 4) % 4];
            return (
              <Link
                key={it.href}
                href={it.href}
                draggable={false}
                className={`svc-card group relative flex h-[25rem] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 sm:h-[33rem] sm:w-[23rem] sm:p-7 ${t.card}`}
              >
                <span aria-hidden className="svc-bignum pointer-events-none absolute inset-x-0 top-[12%] select-none text-center text-[8rem] font-bold leading-none sm:text-[10rem]">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative z-10 flex items-start justify-between">
                  <span className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide bg-ink text-white`}>{it.group}</span>
                  <span className="select-none pt-1 text-sm font-bold tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold leading-tight sm:text-[1.8rem]">{it.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-80">{it.line}</p>
                  <span className="mt-5 inline-flex items-center gap-3 text-sm font-bold">
                    {it.cta}
                    <span className={`svc-arrow flex h-9 w-9 items-center justify-center rounded-full ${shapeIdx === 3 ? "bg-accent text-ink" : "bg-ink text-white"}`}><Arrow /></span>
                  </span>
                </div>
              </Link>
            );
          })()
        ))}
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl items-center gap-6 px-6">
        <div className="h-0.5 flex-1 bg-line" aria-hidden>
          <div className="h-full origin-left bg-ink transition-transform duration-200 rtl:origin-right" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
        </div>
        <p dir="ltr" className="text-sm font-bold tabular-nums">
          {String(Math.round(progress * (items.length - 1)) + 1).padStart(2, "0")}
          <span className="text-neutral-400"> / {String(items.length).padStart(2, "0")}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={prev} className="flex h-12 w-12 items-center justify-center border border-ink text-xl hover:bg-ink hover:text-white">
            <Arrow className="rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={next} className="flex h-12 w-12 items-center justify-center border border-ink text-xl hover:bg-ink hover:text-white">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}
