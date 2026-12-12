"use client";

import { useEffect, useState } from "react";

type Copy = { title: string; text: string; cta: string; message: string; close: string; label: string; online: string };

const NUMBER = "971545951383";

// Floating WhatsApp button, bottom right. Opens a small chat card; nudges open once per visit.
export default function WhatsAppWidget({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const href = `https://api.whatsapp.com/send?phone=${NUMBER}&text=${encodeURIComponent(copy.message)}`;

  return (
    <div className="float-cta pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <div
        role="dialog"
        aria-label={copy.title}
        aria-hidden={!open}
        className={`w-[19rem] origin-bottom-right overflow-hidden bg-white shadow-[0_18px_50px_rgba(24,36,51,.25)] transition-all duration-300 ${
          open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between bg-[#075e54] px-5 py-4 text-white">
          <div>
            <p className="font-semibold">{copy.title}</p>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-[#25d366]" aria-hidden />
              {copy.online}
            </p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={copy.close} tabIndex={open ? 0 : -1} className="p-1 text-2xl leading-none text-white/80 hover:text-white">
            ×
          </button>
        </div>
        <div className="bg-[#ece5dd] p-5">
          <p className="inline-block max-w-[15rem] bg-white px-4 py-3 text-sm leading-relaxed text-ink">{copy.text}</p>
        </div>
        <div className="p-4">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="block bg-[#25d366] px-5 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {copy.cta}
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={copy.label}
        aria-expanded={open}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_rgba(24,36,51,.3)] transition-transform duration-300 hover:scale-110"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M16.01 3C8.84 3 3.02 8.82 3.02 15.98c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.73a12.96 12.96 0 0 0 6.31 1.61h.01c7.16 0 12.98-5.82 12.98-12.98C29 8.82 23.17 3 16.01 3Zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.03 1.06-3.88-.25-.4a10.7 10.7 0 0 1-1.64-5.7c0-5.92 4.82-10.74 10.75-10.74 2.87 0 5.57 1.12 7.6 3.15a10.67 10.67 0 0 1 3.14 7.6c0 5.93-4.82 10.75-10.73 10.75Zm5.89-8.05c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6a9.7 9.7 0 0 1-1.79-2.22c-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" />
        </svg>
      </button>
    </div>
  );
}
