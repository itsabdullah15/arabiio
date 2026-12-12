"use client";

import { useEffect, useRef } from "react";
import Swap from "./Swap";

type Item = { q: string; a: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
// One conversation step per item: you "type" (dots on the left), your question lands, we "type" (dots on the right), our answer lands.
const L = 1.35;

// Full-screen scroll-driven chat. The section pins for the whole length of the conversation: the big heading sits at the
// top, then each question rises in, three dots, then the answer. As messages pile up the whole thing slides up to the top
// edge of the screen, and sliding back down returns it. Only transforms and opacity are animated (layout is measured once),
// and the scroll position is smoothed, so it stays fluid. All answers stay in the page HTML for search engines.
export default function FaqList({ items, you, still, cta, heading, tone = "dark" }: { items: Item[]; you: string; still?: string; cta?: string; heading: React.ReactNode; tone?: "dark" | "light" }) {
  const n = items.length;
  const outer = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const qs = useRef<(HTMLDivElement | null)[]>([]);
  const lts = useRef<(HTMLDivElement | null)[]>([]);
  const ts = useRef<(HTMLDivElement | null)[]>([]);
  const as = useRef<(HTMLDivElement | null)[]>([]);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const o = outer.current;
    const w = win.current;
    const l = list.current;
    if (!o || !w || !l) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let marks: { s: number; y: number }[] = [];
    let target = 0;
    let cur = 0;
    let raf = 0;
    let visible = true;

    // Positions are measured with offset* (not affected by transforms). The list and every row are position:relative.
    const measure = () => {
      marks = [{ s: -1, y: 0 }];
      items.forEach((_, i) => {
        const row = rows.current[i]!;
        const q = qs.current[i]!;
        const a = as.current[i]!;
        const top = row.offsetTop;
        marks.push({ s: i * L + 0.35, y: top + q.parentElement!.offsetTop + q.parentElement!.offsetHeight });
        marks.push({ s: i * L + 1.0, y: top + a.parentElement!.offsetTop + a.parentElement!.offsetHeight });
      });
    };
    const camera = (s: number) => {
      let y = marks[0].y;
      for (let k = 1; k < marks.length; k++) {
        const a = marks[k - 1];
        const b = marks[k];
        if (s <= b.s) {
          y = a.y + (b.y - a.y) * clamp((s - a.s) / (b.s - a.s));
          break;
        }
        y = b.y;
      }
      // keep the newest message about a third of the way up from the bottom, never scroll past the start
      return Math.max(0, y - (w.clientHeight - 120));
    };
    const paint = () => {
      items.forEach((_, i) => {
        const b = i * L;
        const lt = cur >= b && cur < b + 0.35 ? 1 : 0;
        const qp = ease(clamp((cur - (b + 0.35)) / 0.3));
        const tp = cur >= b + 0.7 && cur < b + 1.0 ? 1 : 0;
        const ap = ease(clamp((cur - (b + 1.0)) / 0.3));
        const lel = lts.current[i]!;
        lel.style.opacity = String(lt);
        lel.style.transform = `translate3d(0, ${(1 - lt) * 10}px, 0)`;
        const q = qs.current[i]!;
        q.style.opacity = String(qp);
        q.style.transform = `translate3d(0, ${(1 - qp) * 36}px, 0) scale(${0.94 + 0.06 * qp})`;
        const t = ts.current[i]!;
        t.style.opacity = String(tp);
        t.style.transform = `translate3d(0, ${(1 - tp) * 10}px, 0)`;
        const a = as.current[i]!;
        a.style.opacity = String(ap);
        a.style.transform = `translate3d(0, ${(1 - ap) * 28}px, 0) scale(${0.95 + 0.05 * ap})`;
      });
      const cam = camera(cur);
      l.style.transform = `translate3d(0, ${-cam}px, 0)`;
      // soft fade only in the top 14% of the screen, so messages leave through the top edge
      const wh = w.clientHeight;
      items.forEach((_, i) => {
        const row = rows.current[i]!;
        const bottom = row.offsetTop + row.offsetHeight - cam;
        row.style.opacity = String(0.2 + 0.8 * clamp(bottom / (wh * 0.14)));
      });
      if (pop.current) {
        const pp = ease(clamp((cur - n * L * 0.4) / 0.6));
        pop.current.style.opacity = String(pp);
        pop.current.style.transform = `translate3d(0, ${(1 - pp) * 40}px, 0) scale(${0.96 + 0.04 * pp})`;
        pop.current.style.pointerEvents = pp > 0.6 ? "auto" : "none";
      }
      if (count.current) count.current.textContent = String(clamp(Math.floor(cur / L) + 1, 1, n)).padStart(2, "0");
    };
    const readTarget = () => {
      const span = Math.max(1, o.offsetHeight - window.innerHeight);
      target = clamp(-o.getBoundingClientRect().top / span) * (n * L + 0.1);
    };
    const loop = () => {
      raf = 0;
      readTarget();
      cur += (target - cur) * (reduce ? 1 : 0.22);
      if (Math.abs(target - cur) < 0.001) cur = target;
      paint();
      if (visible && cur !== target) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      measure();
      kick();
    };

    measure();
    readTarget();
    cur = target;
    paint();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      document.body.classList.toggle("faq-live", visible);
      if (visible) kick();
    }, { rootMargin: "150px" });
    io.observe(o);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      io.disconnect();
      document.body.classList.remove("faq-live");
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [items, n]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current || !tag.current) return;
    const r = stage.current.getBoundingClientRect();
    tag.current.style.transform = `translate3d(${e.clientX - r.left + 16}px, ${e.clientY - r.top + 18}px, 0)`;
    tag.current.style.opacity = "1";
  };
  const onLeave = () => tag.current && (tag.current.style.opacity = "0");

  const dark = tone === "dark";
  const border = dark ? "border-white" : "border-ink";

  return (
    <div ref={outer} style={{ height: `${Math.round((n * L + 0.1) * 80 + 100)}vh` }} className="relative">
      <div ref={stage} onPointerMove={onMove} onPointerLeave={onLeave} className="sticky top-0 h-dvh overflow-hidden">
        <span ref={tag} aria-hidden className="pointer-events-none absolute start-0 top-0 z-20 hidden bg-accent px-5 py-2 text-lg font-bold text-ink opacity-0 transition-opacity duration-200 md:block" style={{ borderRadius: 999 }}>
          {you}
        </span>
        <p dir="ltr" className={`absolute end-4 top-4 z-10 px-3 py-1.5 text-sm font-bold tabular-nums sm:end-8 sm:top-7 ${dark ? "bg-ink text-white/70" : "bg-sand text-ink/70"}`}>
          <span ref={count}>01</span> / {String(n).padStart(2, "0")}
        </p>
        {still && cta && (
          <div ref={pop} style={{ opacity: 0 }} className="absolute bottom-4 end-4 z-20 w-[min(20rem,calc(100%-2rem))] rounded-3xl border-2 border-ink bg-white p-5 text-ink shadow-[0_18px_50px_-12px_rgba(0,0,0,.45)] will-change-transform sm:bottom-8 sm:end-8">
            <p className="text-xl font-bold leading-snug">{still}</p>
            <button type="button" onClick={() => window.dispatchEvent(new Event("open-project"))} className="mt-4 w-full rounded-full bg-ink px-6 py-3 text-sm font-bold uppercase text-white transition-colors hover:bg-accent hover:text-ink">
              <Swap>{cta}</Swap>
            </button>
          </div>
        )}
        <div ref={win} className="relative h-full overflow-hidden">
          <div ref={list} className="relative mx-auto w-full max-w-4xl px-5 pt-24 will-change-transform sm:pt-28">
            <div className="pb-10 sm:pb-14">{heading}</div>
            {items.map((it, i) => (
              <div key={it.q} ref={(el) => { rows.current[i] = el; }} className="relative pb-1">
                <div className="relative flex justify-start pt-4">
                  <div ref={(el) => { lts.current[i] = el; }} aria-hidden style={{ opacity: 0 }} className="absolute bottom-0 start-0 will-change-transform">
                    <span className={`flex gap-1.5 rounded-3xl rounded-es-lg border-2 px-6 py-5 ${dark ? "border-white bg-sand" : "border-ink bg-white"}`}>
                      <i className="faq-dot" /><i className="faq-dot" style={{ animationDelay: ".15s" }} /><i className="faq-dot" style={{ animationDelay: ".3s" }} />
                    </span>
                  </div>
                  <div ref={(el) => { qs.current[i] = el; }} style={{ opacity: 0 }} className="max-w-[92%] origin-bottom-left will-change-transform">
                    <p className={`rounded-3xl rounded-es-lg border-2 px-6 py-4 text-lg font-semibold leading-snug sm:px-7 sm:py-5 sm:text-2xl ${dark ? "border-white bg-sand text-ink" : "border-ink bg-white text-ink"}`}>{it.q}</p>
                  </div>
                </div>
                <div className="relative pt-3">
                  <div ref={(el) => { as.current[i] = el; }} style={{ opacity: 0 }} className="flex items-end justify-end gap-3 origin-bottom-right will-change-transform">
                    <p className={`max-w-[min(100%,44rem)] rounded-3xl rounded-ee-lg border-2 bg-accent px-6 py-5 text-base leading-relaxed text-ink sm:px-7 sm:text-lg ${border}`}>{it.a}</p>
                    <span aria-hidden className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold text-ink shadow">AR</span>
                  </div>
                  <div ref={(el) => { ts.current[i] = el; }} aria-hidden style={{ opacity: 0 }} className="absolute inset-x-0 bottom-0 flex justify-end gap-3 will-change-transform">
                    <span className={`flex gap-1.5 rounded-3xl rounded-ee-lg border-2 bg-accent px-6 py-5 ${border}`}>
                      <i className="faq-dot" /><i className="faq-dot" style={{ animationDelay: ".15s" }} /><i className="faq-dot" style={{ animationDelay: ".3s" }} />
                    </span>
                    <span className="w-11 shrink-0" />
                  </div>
                </div>
              </div>
            ))}
            <div className="h-[40vh]" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
