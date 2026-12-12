"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LANGS = [
  { code: "en", name: "English" },
  { code: "ar", name: "العربية" },
] as const;

// Switches between the English and Arabic versions of the *same* page (/en/... <-> /ar/...).
export default function LangMenu({ lang, label }: { lang: string; label: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  const hrefFor = (code: string) => pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${code}`);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} translate="no" className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${label}: ${current.name}`}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 border border-white/40 px-3.5 py-2 text-sm font-bold uppercase text-white transition-colors hover:border-accent hover:text-accent"
      >
        <span>{lang}</span>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-50 mt-2 min-w-40 overflow-hidden bg-white py-1 shadow-xl">
          {LANGS.map((l) => (
            <li key={l.code}>
              <Link
                href={hrefFor(l.code)}
                hrefLang={l.code}
                lang={l.code}
                onClick={() => setOpen(false)}
                aria-current={l.code === lang ? "true" : undefined}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-start text-sm font-semibold text-ink hover:bg-sand ${l.code === lang ? "bg-sand" : ""}`}
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
