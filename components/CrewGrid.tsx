"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "./Reveal";

export type Member = { name: string; role: string; years: number; photo: string; linkedin: string; dept: string };

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

// The crew, with filter chips by department. Photos are black and white until you point at them, so mixed photos read as one set.
export default function CrewGrid({ crew, yrs, filters }: { crew: Member[]; yrs: string; filters: Record<string, string> }) {
  const [f, setF] = useState("all");
  const list = f === "all" ? crew : crew.filter((m) => m.dept === f);
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist">
        {Object.entries(filters).map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={f === k} onClick={() => setF(k)} className={`rounded-full border-2 border-ink px-5 py-2 text-sm font-bold transition-colors ${f === k ? "bg-ink text-white" : "hover:bg-accent"}`}>{label}</button>
        ))}
      </div>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.name + f} delay={(i % 4) * 70}>
            <article className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand">
                <div className="tp absolute inset-0">
                  {p.photo ? (
                    <Image src={p.photo} alt={p.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-accent text-7xl font-bold text-ink">{initials(p.name)}</div>
                  )}
                </div>
                {p.linkedin && (
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`} className="absolute bottom-3 end-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,background-color] duration-300 hover:bg-accent group-hover:opacity-100 focus-visible:opacity-100 max-sm:opacity-100">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.75 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4z" /></svg>
                  </a>
                )}
              </div>
              <p className="mt-4 text-lg font-semibold leading-tight">{p.name}</p>
              <p className="text-neutral-600">{p.role}</p>
              {p.years >= 2 && <p className="mt-1 text-sm text-neutral-400">{p.years} {yrs}</p>}
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
