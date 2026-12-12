"use client";

import { useEffect, useState } from "react";

// "In this article": lists the sections and lights up the one being read.
export default function PostToc({ title, items }: { title: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={title}>
      <p className="mb-4 text-xs font-bold uppercase tracking-wide text-neutral-500">{title}</p>
      <ol className="border-s border-line">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "true" : undefined}
              className={`-ms-px flex gap-3 border-s-2 py-2.5 ps-4 text-[15px] leading-snug transition-colors ${active === it.id ? "border-red font-semibold text-ink" : "border-transparent text-neutral-500 hover:text-ink"}`}
            >
              <span className="tabular-nums text-neutral-400">{String(i + 1).padStart(2, "0")}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
