"use client";

import { useEffect, useRef } from "react";

// Pins its content while the page scrolls, and uses that scroll to slide the inner `.svc-track` carousel sideways.
// Content travels left to right (starts on the last card and ends on the first). Only when the end is reached does the page below continue.
export default function PinSection({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = outer.current;
    const track = o?.querySelector<HTMLElement>(".svc-track");
    if (!o || !track) return;
    let raf = 0, cur = 0, live = true, max = 0;
    const rtl = () => (getComputedStyle(track).direction === "rtl" ? -1 : 1);
    const measure = () => {
      max = Math.max(0, track.scrollWidth - track.clientWidth);
      o.style.height = `${max + innerHeight}px`;
    };
    const tick = () => {
      raf = 0;
      const span = Math.max(1, o.offsetHeight - innerHeight);
      const t = Math.min(1, Math.max(0, -o.getBoundingClientRect().top / span));
      cur += (t - cur) * 0.25;
      if (Math.abs(t - cur) < 0.0005) cur = t;
      if (bar.current) bar.current.style.transform = `scaleX(${cur})`;
      if (!track.classList.contains("is-dragging")) track.scrollLeft = rtl() * max * (1 - cur);
      if (live && cur !== t) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onResize = () => { measure(); kick(); };
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; document.body.classList.toggle("faq-live", live); if (live) kick(); }, { rootMargin: "100px" });
    io.observe(o);
    track.style.scrollSnapType = "none";
    measure();
    kick();
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => { document.body.classList.remove("faq-live"); io.disconnect(); removeEventListener("scroll", kick); removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={outer} style={{ height: "300vh" }} className="relative">
      <div className="pin-stage sticky top-0 flex h-dvh flex-col overflow-hidden pb-6 pt-10 sm:pb-8 sm:pt-16">
        <div className="my-auto">{children}</div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-ink/10">
          <div ref={bar} className="h-full origin-left bg-red rtl:origin-right" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </div>
  );
}
