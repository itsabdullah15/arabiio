"use client";

import { useEffect, useState } from "react";

// Full-screen hero with one of our real films playing muted behind the headline (desktop only, after the page has
// loaded), and a "watch our film" button that opens it with sound.
export default function HeroVideo({ id, playLabel, closeLabel, ringText, children, footer }: { id: string; playLabel: string; closeLabel: string; ringText: string; children: React.ReactNode; footer?: React.ReactNode }) {
  const [bg, setBg] = useState(false);
  const [bgReady, setBgReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!mq.matches || conn?.saveData) return;
    let t: ReturnType<typeof setTimeout>;
    const go = () => { t = setTimeout(() => setBg(true), 800); };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", go); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const ring = `${ringText} · ${ringText} · `;
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full scale-[1.4] object-cover" />
        {bg && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0`}
            title=""
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            onLoad={() => setTimeout(() => setBgReady(true), 1200)}
            className={`pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-[1.5] border-0 transition-opacity duration-1000 ${bgReady ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <div className="absolute inset-0 bg-ink/65" />
      </div>
      <div aria-hidden className="grain" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pb-8 pt-28 sm:pb-10 sm:pt-32">
        {children}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={playLabel}
          className="hero-play group mt-10 flex items-center gap-4 self-start text-sm font-bold uppercase tracking-wide md:absolute md:bottom-14 md:end-6 md:mt-0 md:h-36 md:w-36 md:justify-center md:self-auto"
        >
          <span className="relative flex h-20 w-20 shrink-0 items-center justify-center md:h-full md:w-full">
            <svg viewBox="0 0 120 120" className="hero-spin absolute inset-0 hidden h-full w-full md:block" aria-hidden>
              <defs><path id="hv-ring" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
              <text fontSize="10.5" fontWeight="700" letterSpacing="2.4" fill="#fff"><textPath href="#hv-ring">{ring}</textPath></text>
            </svg>
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:scale-110 md:h-[4.4rem] md:w-[4.4rem]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 rtl:-scale-x-100" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
          <span className="md:hidden">{playLabel}</span>
        </button>
      </div>

      {footer}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={playLabel} className="proj-backdrop fixed inset-0 z-[9990] flex items-center justify-center bg-ink/95 p-4 sm:p-10" onClick={() => setOpen(false)}>
          <button type="button" onClick={() => setOpen(false)} aria-label={closeLabel} className="absolute end-5 top-5 flex h-12 w-12 items-center justify-center border border-white/40 text-2xl text-white transition-colors hover:bg-accent hover:text-ink">×</button>
          <div className="aspect-video w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={playLabel}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
