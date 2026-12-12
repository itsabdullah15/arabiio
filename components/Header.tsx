"use client";

import Swap from "./Swap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LangMenu from "./LangMenu";
import type { Dict } from "@/lib/i18n/en";
import type { MenuGroup } from "@/lib/i18n";

const linkCls = "text-[15px] font-bold uppercase text-white transition-colors hover:text-accent";

function Chevron({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={up ? "rotate-180" : ""}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Dropdown({ label, groups, align = "left" }: { label: string; groups: MenuGroup[]; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hovered = useRef(false);
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    hovered.current = true;
    setOpen(true);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      hovered.current = false;
      setOpen(false);
    }, 180);
  };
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
    <div ref={ref} className="relative" onPointerEnter={enter} onPointerLeave={leave}>
      <button type="button" aria-expanded={open} onClick={() => (hovered.current ? setOpen(true) : setOpen(!open))} className={`flex items-center gap-1.5 ${linkCls} ${open ? "text-accent" : ""}`}>
        {label}
        <Chevron up={open} />
      </button>
      {open && (
        <div className={`absolute top-full z-50 pt-4 ${align === "right" ? "end-0" : "start-0"}`}>
          <div className="menu-in min-w-64 bg-white px-7 py-6 shadow-2xl">
            {groups.map((g, gi) => (
              <div key={gi} className={gi > 0 ? "mt-5" : ""}>
                {g.heading && <p className="mb-2 text-xs font-bold uppercase text-red-text">{g.heading}</p>}
                <ul className="space-y-3.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setOpen(false)} className="block whitespace-nowrap text-[15px] font-bold uppercase text-ink hover:text-red-text">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type Menus = { services: MenuGroup[]; work: MenuGroup[]; about: MenuGroup[] };

export default function Header({ lang, menus, labels }: { lang: string; menus: Menus; labels: Dict["nav"] }) {
  const pathname = usePathname();
  const isHome = pathname === `/${lang}`;
  // The menu is tied to the page it was opened on, so it closes by itself when the route changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const mobile = openOn === pathname;
  const setMobile = (v: boolean) => setOpenOn(v ? pathname : null);
  useEffect(() => {
    document.body.classList.toggle("menu-open", mobile);
    return () => document.body.classList.remove("menu-open");
  }, [mobile]);

  const mobileGroups: { title: string; groups: MenuGroup[] }[] = [
    { title: labels.services, groups: menus.services },
    { title: labels.work, groups: menus.work },
    { title: labels.about, groups: menus.about },
  ];

  return (
    <header className={`z-50 w-full ${isHome && !mobile ? "absolute inset-x-0 top-0" : "relative bg-ink"}`}>
      <button
        type="button"
        aria-label={labels.menu}
        aria-expanded={mobile}
        onClick={() => setMobile(!mobile)}
        className="absolute start-4 top-6 z-10 flex h-10 w-10 items-center justify-center border border-white/40 text-white md:hidden"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {mobile ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <div className="absolute end-4 top-6 z-10 sm:end-8">
        <LangMenu lang={lang} label={labels.menu} />
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-6 py-5 lg:gap-12">
        <div className="hidden items-center gap-8 md:flex lg:gap-11">
          <Dropdown label={labels.services} groups={menus.services} />
          <Dropdown label={labels.work} groups={menus.work} />
        </div>
        <Link href={`/${lang}`} aria-label={labels.homeLabel} className="flex h-[72px] w-[72px] shrink-0 items-center justify-center border-[3px] border-white p-1.5">
          <Image src="/logo-white.png" alt="Arabiio" width={421} height={255} className="h-auto w-full" priority />
        </Link>
        <div className="hidden items-center gap-8 md:flex lg:gap-11">
          <Dropdown label={labels.about} groups={menus.about} align="right" />
          <Link href={`/${lang}/contact`} className={linkCls}><Swap>{labels.contact}</Swap></Link>
        </div>
      </nav>

      {mobile && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-white/10 px-6 pb-8 pt-4 text-white md:hidden">
          {mobileGroups.map((m) => (
            <div key={m.title} className="mb-6">
              <p className="mb-3 text-sm font-bold uppercase text-accent">{m.title}</p>
              {m.groups.map((g, gi) => (
                <ul key={gi} className="mb-3 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-[15px] font-semibold">{l.label}</Link></li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
          <Link href={`/${lang}/contact`} className="inline-block bg-accent px-7 py-3 text-sm font-bold uppercase text-ink"><Swap>{labels.contact}</Swap></Link>
        </div>
      )}
    </header>
  );
}
