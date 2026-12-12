"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Card = { title: string; text: string; cta: string; href: string };

export const TONES = [
  { card: "bg-accent text-ink", btn: "bg-ink text-accent hover:bg-white hover:text-ink", fill: "#182433", hole: "#fdc13a" },
  { card: "bg-[#f7e6d7] text-ink", btn: "bg-ink text-[#f7e6d7] hover:bg-accent hover:text-ink", fill: "#182433", hole: "#f7e6d7" },
  { card: "bg-red text-white", btn: "bg-ink text-white hover:bg-accent hover:text-ink", fill: "#fdc13a", hole: "#f84c44" },
  { card: "border-2 border-accent bg-ink text-white", btn: "bg-accent text-ink hover:bg-white hover:text-ink", fill: "#fdc13a", hole: "#182433" },
];

export function Shape({ i, fill, hole }: { i: number; fill: string; hole: string }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 200 200" className="shape shape-spin h-full w-full" aria-hidden>
        {Array.from({ length: 8 }, (_, k) => (
          <ellipse key={k} cx="100" cy="54" rx="17" ry="46" fill={fill} transform={`rotate(${k * 45} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="10" fill={hole} />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 200 200" className="shape shape-spin-rev h-full w-full" aria-hidden>
        {Array.from({ length: 16 }, (_, k) => {
          const a = (k / 16) * Math.PI * 2;
          return <circle key={k} cx={100 + Math.cos(a) * 66} cy={100 + Math.sin(a) * 66} r="21" fill={fill} />;
        })}
        <circle cx="100" cy="100" r="70" fill={fill} />
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 200 200" className="shape shape-orbit h-full w-full" aria-hidden>
        {Array.from({ length: 7 }, (_, k) => {
          const a = (k / 7) * Math.PI * 2;
          return <circle key={k} className="shape-dot" style={{ animationDelay: `${k * 0.25}s` }} cx={100 + Math.cos(a) * 56} cy={100 + Math.sin(a) * 56} r="22" fill={fill} />;
        })}
        <circle cx="100" cy="100" r="20" fill={fill} />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" className="shape h-full w-full overflow-visible" aria-hidden>
      {[[34, 34], [114, 34], [34, 114], [114, 114]].map(([x, y], k) => (
        <rect key={k} className={`shape-slide ${k % 2 ? "shape-slide-b" : ""}`} style={{ animationDelay: `${(k >> 1) * -0.4}s` }} x={x} y={y} width="52" height="52" rx="15" fill={fill} />
      ))}
    </svg>
  );
}

// One row of colour cards. The section pins while you scroll: the row slides fully across the screen, and only
// when the last card is reached does the page below continue.
export default function FourThings({ title, cards }: { title: string; cards: Card[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const o = outer.current, r = row.current;
    if (!o || !r) return;
    const rtl = getComputedStyle(o).direction === "rtl" ? -1 : 1;
    let cur = 0, raf = 0, live = true, over = 0;
    const measure = () => {
      over = Math.max(0, r.scrollWidth - document.documentElement.clientWidth);
      o.style.height = `${over + innerHeight}px`;
    };
    const tick = () => {
      raf = 0;
      const span = Math.max(1, o.offsetHeight - innerHeight);
      const t = Math.min(1, Math.max(0, -o.getBoundingClientRect().top / span));
      cur += (t - cur) * 0.25;
      if (Math.abs(t - cur) < 0.0005) cur = t;
      r.style.transform = `translate3d(${-rtl * over * cur}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${0.04 + 0.96 * cur})`;
      const vw = document.documentElement.clientWidth;
      let best = 0, bd = 1e9;
      Array.from(r.children).forEach((el, k) => {
        const b = (el as HTMLElement).getBoundingClientRect();
        const d = (b.left + b.width / 2 - vw / 2) / vw;
        const f = Math.min(1, Math.abs(d) * 1.4);
        (el as HTMLElement).style.transform = `translate3d(0,${f * 26}px,0) scale(${1 - f * 0.07}) rotate(${d * -3.5}deg)`;
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = k; }
      });
      if (num.current) num.current.textContent = String(best + 1).padStart(2, "0");
      if (live && cur !== t) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onResize = () => { measure(); kick(); };
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) kick(); }, { rootMargin: "100px" });
    io.observe(o);
    measure();
    kick();
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => { io.disconnect(); removeEventListener("scroll", kick); removeEventListener("resize", onResize); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="relative bg-ink text-white">
      <div className="bg-sand pb-20 pt-24 text-ink sm:pb-28 sm:pt-32">
        <h2 className="mx-auto max-w-5xl px-6 text-center text-[clamp(3rem,10vw,8rem)] font-bold uppercase leading-[0.92] tracking-tight">{title}</h2>
      </div>
      <div ref={outer} style={{ height: "400vh" }} className="relative">
        <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
          <div aria-hidden className="mx-auto mb-8 flex w-[min(72rem,calc(100%-3rem))] items-baseline justify-between text-white/60">
            <p dir="ltr" className="text-sm font-bold tabular-nums"><span ref={num} className="text-4xl text-accent sm:text-5xl">01</span> <span className="ms-1">/ {String(cards.length).padStart(2, "0")}</span></p>
          </div>
          <div ref={row} className="flex w-max gap-5 px-6 will-change-transform sm:px-[max(1.5rem,calc((100vw-72rem)/2))]">
            {cards.map((c, i) => {
              const t = TONES[i % 4];
              return (
                <article key={c.title} style={{ willChange: "transform" }} className={`four-card group flex min-h-[32rem] w-[78vw] shrink-0 flex-col items-center rounded-[2rem] px-6 pb-8 pt-9 text-center sm:w-[20rem] ${t.card}`}>
                  <h3 className="text-3xl font-bold leading-tight">{c.title}</h3>
                  <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed opacity-80">{c.text}</p>
                  <div className="my-auto h-44 w-44 py-6"><Shape i={i % 4} fill={t.fill} hole={t.hole} /></div>
                  <Link href={c.href} className={`rounded-full px-7 py-3.5 text-base font-bold transition-colors duration-300 ${t.btn}`}>{c.cta}</Link>
                </article>
              );
            })}
          </div>
          <div aria-hidden className="mx-auto mt-8 h-1 w-[min(72rem,calc(100%-3rem))] rounded-full bg-white/10">
            <div ref={bar} className="h-full origin-left rounded-full bg-accent rtl:origin-right" style={{ transform: "scaleX(.04)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
