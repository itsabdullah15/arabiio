"use client";

import { useState } from "react";

export default function ShareLinks({ title, label, copy, copied, url }: { title: string; label: string; copy: string; copied: string; url: string }) {
  const [done, setDone] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const btn = "border-2 border-ink px-3 py-1.5 text-xs font-bold uppercase transition-colors hover:bg-ink hover:text-white";
  return (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-neutral-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        <a className={btn} href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className={btn} href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">X</a>
        <button
          type="button"
          className={btn}
          onClick={() => navigator.clipboard?.writeText(url).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}
        >
          {done ? copied : copy}
        </button>
      </div>
    </div>
  );
}
