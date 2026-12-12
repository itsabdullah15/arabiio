"use client";

import { useEffect, useState } from "react";
import Swap from "./Swap";
import ProjectCard from "./ProjectCard";
import { type ProjectCopy } from "./ProjectForm";

// Floating "Start a project" button. Opens a full-screen sheet with stacked, tilted cards and the enquiry form.
export default function StartProject({ label, title, text, close, copy, services, chips }: { label: string; title: string; text: string; close: string; copy: ProjectCopy; services: string[]; chips: string[] }) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);

  // The floating button waits until you have scrolled past the top of the page.
  useEffect(() => {
    const on = () => setSeen(window.scrollY > 500 && window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-project", show);
    return () => window.removeEventListener("open-project", show);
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

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`float-cta fixed bottom-6 start-6 z-40 flex items-center gap-3 bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-ink transition-[colors,opacity,transform] duration-300 hover:bg-ink hover:text-white ${seen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <Swap>{label}</Swap>
        <span aria-hidden>↗</span>
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={title} className="proj-backdrop fixed inset-0 z-[9990] overflow-y-auto bg-ink/95" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <button type="button" onClick={() => setOpen(false)} aria-label={close} className="fixed end-5 top-5 z-10 flex h-12 w-12 items-center justify-center border border-white/40 text-2xl text-white transition-colors hover:bg-accent hover:text-ink">
            ×
          </button>
          <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <ProjectCard title={title} text={text} copy={copy} services={services} chips={chips} />
          </div>
        </div>
      )}
    </>
  );
}
