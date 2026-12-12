"use client";

import { useEffect, useRef } from "react";

// A soft ring that trails the mouse and grows over links and buttons. Native cursor stays visible.
export default function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ring.current!;
    const d = dot.current!;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      r.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      d.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      r.dataset.show = "1";
      d.dataset.show = "1";
      const el = e.target as Element | null;
      const hot = !!el?.closest("a, button, summary, [role=button], label");
      const text = !!el?.closest("input, textarea");
      r.dataset.hot = hot ? "1" : "";
      r.dataset.text = text ? "1" : "";
      d.dataset.text = text ? "1" : "";
    };
    const leave = () => {
      r.dataset.show = "";
      d.dataset.show = "";
    };
    const down = () => (r.dataset.down = "1");
    const up = () => (r.dataset.down = "");
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden className="cursor-ring" />
      <div ref={dot} aria-hidden className="cursor-dot" />
    </>
  );
}
