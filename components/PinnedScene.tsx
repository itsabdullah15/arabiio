"use client";

import { useEffect, useRef, useState } from "react";
import Scene from "./Scene";

type Step = { t: string; d: string; points?: string[] };

// Left column stays pinned while the steps on the right scroll past; the active step lights up.
export default function PinnedScene({ eyebrow, title, steps, tone = "dark" }: { eyebrow?: string; title: string; steps: Step[]; tone?: "dark" | "light" }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const dark = tone === "dark";
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <section className={dark ? "bg-ink text-white" : "bg-sand text-ink"}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:self-start">
          {eyebrow && <p className="mb-4 text-sm font-semibold text-accent">{eyebrow}</p>}
          <h2 className="text-5xl font-semibold leading-[1.05] sm:text-6xl">{title}</h2>
          <Scene variant="strip" tone={tone} className="mt-6 hidden h-56 w-full lg:block" />
          <div className="mt-4 hidden items-end gap-4 lg:flex" dir="ltr" aria-hidden>
            <span key={active} className="pin-num text-[6.5rem] font-bold leading-[0.8] text-accent">{n(active)}</span>
            <span className={`pb-2 text-2xl font-semibold ${dark ? "text-white/40" : "text-ink/40"}`}>/ {n(steps.length - 1)}</span>
          </div>
          <div className={`mt-8 hidden h-0.5 w-full max-w-xs lg:block ${dark ? "bg-white/15" : "bg-ink/15"}`} aria-hidden>
            <div className="h-full origin-left bg-accent transition-transform duration-500 rtl:origin-right" style={{ transform: `scaleX(${(active + 1) / steps.length})` }} />
          </div>
        </div>

        <ol className="relative">
          <span aria-hidden className={`absolute inset-y-0 start-0 hidden w-px lg:block ${dark ? "bg-white/15" : "bg-ink/15"}`} />
          <span aria-hidden className="absolute start-0 top-0 hidden w-px origin-top bg-accent transition-transform duration-700 ease-out lg:block" style={{ height: "100%", transform: `scaleY(${(active + 1) / steps.length})` }} />
          {steps.map((s, i) => (
            <li
              key={s.t}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`flex min-h-[60vh] flex-col justify-center border-t py-12 transition-all duration-700 lg:min-h-[90vh] lg:ps-14 ${dark ? "border-white/15" : "border-ink/15"} ${
                active === i ? "translate-x-0 opacity-100" : "opacity-25 lg:translate-x-6 lg:rtl:-translate-x-6"
              }`}
            >
              <span className="text-7xl font-bold text-transparent [-webkit-text-stroke:1.5px_currentColor] lg:hidden">{n(i)}</span>
              <h3 className={`mt-4 text-4xl font-semibold leading-[1.05] transition-transform duration-700 sm:text-5xl lg:mt-0 ${active === i ? "lg:scale-100" : "lg:scale-[0.96]"} origin-left rtl:origin-right`}>{s.t}</h3>
              <p className={`mt-6 max-w-md text-xl leading-relaxed ${dark ? "text-white/70" : "text-neutral-700"}`}>{s.d}</p>
              {s.points && (
                <ul className={`mt-8 max-w-md space-y-4 border-t pt-6 ${dark ? "border-white/15" : "border-ink/15"}`}>
                  {s.points.map((pt, k) => (
                    <li
                      key={pt}
                      className={`pt-pt flex gap-4 text-base leading-relaxed ${dark ? "text-white/80" : "text-neutral-700"} ${active === i ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                      style={{ transitionDelay: active === i ? `${250 + k * 140}ms` : "0ms" }}
                    >
                      <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
