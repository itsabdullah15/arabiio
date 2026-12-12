"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "./cards";

type Group = { title: string; blurb: string; items: { href: string; title: string }[] };

// Big service panels that pin and stack: each new panel slides over the previous one, which shrinks and dims.
export default function ServiceStack({ groups }: { groups: Group[] }) {
  const wraps = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      wraps.current.forEach((w, i) => {
        if (!w || i === wraps.current.length - 1) return;
        const card = w.firstElementChild as HTMLElement;
        const r = w.getBoundingClientRect();
        const travel = Math.max(1, r.height - card.offsetHeight);
        const p = Math.min(1, Math.max(0, (24 - r.top) / travel));
        card.style.transform = `scale(${1 - p * 0.06})`;
        card.style.filter = `brightness(${1 - p * 0.35})`;
      });
    };
    const onScroll = () => !raf && (raf = requestAnimationFrame(run));
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {groups.map((g, gi) => (
        <div key={g.title} ref={(el) => { wraps.current[gi] = el; }} className="pb-10" style={{ minHeight: gi < groups.length - 1 ? "130vh" : undefined }}>
          <div
            className={`sticky top-6 origin-top p-8 will-change-transform sm:p-14 ${gi % 2 === 0 ? "bg-ink text-white" : "bg-accent text-ink"}`}
            style={{ minHeight: "32rem" }}
          >
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
              <div>
                <span className="text-sm font-bold">{String(gi + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{g.title}</h2>
                <p className="mt-5 max-w-sm opacity-80">{g.blurb}</p>
              </div>
              <ul className="divide-y divide-current/20 border-y border-current/20">
                {g.items.map((it, i) => (
                  <li key={it.href}>
                    <Link href={it.href} className="stack-row group flex items-center justify-between gap-4 py-4 text-xl font-semibold sm:text-2xl">
                      <span className="flex items-baseline gap-4">
                        <span className="w-7 text-sm font-bold opacity-60">{String(i + 1).padStart(2, "0")}</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{it.title}</span>
                      </span>
                      <Arrow className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
