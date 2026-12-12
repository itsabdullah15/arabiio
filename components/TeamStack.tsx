"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type Lead = { name: string; role: string; years: number; photo: string; linkedin: string };

const TONES = [
  { bg: "#182433", fg: "#ffffff", sub: "rgba(255,255,255,.7)", chip: "#fdc13a", chipFg: "#182433" },
  { bg: "#fdc13a", fg: "#182433", sub: "rgba(24,36,51,.75)", chip: "#182433", chipFg: "#ffffff" },
  { bg: "#f7e6d7", fg: "#182433", sub: "rgba(24,36,51,.7)", chip: "#182433", chipFg: "#ffffff" },
  { bg: "#ffffff", fg: "#182433", sub: "rgba(24,36,51,.65)", chip: "#fdc13a", chipFg: "#182433" },
  { bg: "#f4f1ea", fg: "#182433", sub: "rgba(24,36,51,.7)", chip: "#182433", chipFg: "#ffffff" },
  { bg: "#182433", fg: "#ffffff", sub: "rgba(255,255,255,.7)", chip: "#fdc13a", chipFg: "#182433" },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

// Pinned deck: the founder fills the screen first, then each leader slides up over the one before while it shrinks and dims behind.
export default function TeamStack({ people, yrs }: { people: Lead[]; yrs: string }) {
  const n = people.length;
  const outer = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const photos = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const o = outer.current;
    if (!o) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, target = 0, raf = 0, live = true;
    const paint = () => {
      const vh = innerHeight;
      panels.current.forEach((el, i) => {
        if (!el) return;
        const e = i === 0 ? 1 : clamp(cur - (i - 1));
        const c = clamp(cur - i);
        el.style.transform = `translate3d(0, ${(1 - e) * 100}%, 0) scale(${1 - c * 0.07})`;
        el.style.borderRadius = e < 1 || c > 0 ? "2rem" : "0";
        el.style.visibility = e <= 0 ? "hidden" : "visible";
        const sh = shades.current[i]; if (sh) sh.style.opacity = String(c * 0.55);
        const ph = photos.current[i]; if (ph) ph.style.transform = `translate3d(0, ${(1 - e) * 60 - (cur - i) * 30}px, 0) scale(${1.08 - e * 0.08})`;
        const tx = texts.current[i]; if (tx) { tx.style.opacity = String(clamp(e * 1.4 - 0.25)); tx.style.transform = `translate3d(0, ${(1 - e) * 80}px, 0)`; }
      });
      if (counter.current) counter.current.textContent = String(Math.min(n, Math.round(cur) + 1)).padStart(2, "0");
      void vh;
    };
    const read = () => {
      const span = Math.max(1, o.offsetHeight - innerHeight);
      target = clamp(-o.getBoundingClientRect().top / span) * (n - 1);
    };
    const tick = () => {
      raf = 0;
      read();
      cur += (target - cur) * (reduce ? 1 : 0.18);
      if (Math.abs(target - cur) < 0.001) cur = target;
      paint();
      if (live && cur !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && live) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; document.body.classList.toggle("faq-live", live); if (live) kick(); }, { rootMargin: "100px" });
    io.observe(o);
    read(); cur = target; paint();
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    return () => { document.body.classList.remove("faq-live"); io.disconnect(); removeEventListener("scroll", kick); removeEventListener("resize", kick); cancelAnimationFrame(raf); };
  }, [n]);

  return (
    <div ref={outer} style={{ height: `${(n - 1) * 85 + 130}vh` }} className="relative">
      <div className="sticky top-0 h-dvh overflow-hidden bg-[#0e1621]">
        <p dir="ltr" className="absolute end-5 top-24 z-[60] rounded-full bg-white/90 px-4 py-1.5 text-sm font-bold tabular-nums text-ink sm:end-8 sm:top-28">
          <span ref={counter}>01</span> / {String(n).padStart(2, "0")}
        </p>
        {people.map((p, i) => {
          const t = TONES[i % TONES.length];
          return (
            <div
              key={p.name}
              ref={(el) => { panels.current[i] = el; }}
              style={{ background: t.bg, color: t.fg, zIndex: i + 1, willChange: "transform", visibility: i === 0 ? "visible" : "hidden" }}
              className="absolute inset-0 overflow-hidden"
            >
              <div className="mx-auto flex h-full max-w-6xl flex-col gap-5 px-6 pb-8 pt-28 sm:pt-32 lg:flex-row lg:items-center lg:gap-14">
                <div ref={(el) => { texts.current[i] = el; }} className="order-2 flex flex-1 flex-col justify-center will-change-transform lg:order-1">
                  <span style={{ background: t.chip, color: t.chipFg }} className="mb-5 inline-block self-start rounded-full px-4 py-1.5 text-sm font-bold">{p.role}</span>
                  <h2 className="text-[clamp(2.6rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.92] tracking-tight">{p.name}</h2>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2" style={{ color: t.sub }}>
                    {p.years >= 2 && <p className="text-lg">{p.years} {yrs}</p>}
                    {p.linkedin && (
                      <a href={p.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: t.fg }} className="text-sm font-bold underline underline-offset-4">LinkedIn ↗</a>
                    )}
                  </div>
                </div>
                <div className="relative order-1 min-h-0 flex-[0_0_42%] overflow-hidden rounded-[1.75rem] lg:order-2 lg:h-[74vh] lg:w-[min(32vw,26rem)] lg:flex-none">
                  <div ref={(el) => { photos.current[i] = el; }} className="absolute inset-0 will-change-transform">
                    {p.photo ? (
                      <Image src={p.photo} alt={p.name} fill priority={i < 2} sizes="(min-width:1024px) 30vw, 90vw" className="object-cover grayscale" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-8xl font-bold" style={{ background: t.chip, color: t.chipFg }}>{initials(p.name)}</div>
                    )}
                  </div>
                </div>
              </div>
              <div ref={(el) => { shades.current[i] = el; }} aria-hidden className="pointer-events-none absolute inset-0 bg-black opacity-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
