"use client";

import { useState } from "react";

// Shows the thumbnail first and loads the YouTube player only on click, so the page stays fast.
export default function YouTube({ id, title, play }: { id: string; title: string; play: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="group">
      <div className="relative aspect-video overflow-hidden bg-ink">
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`${play}: ${title}`} className="absolute inset-0 block h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-ink/25 transition-colors duration-300 group-hover:bg-ink/0" />
            <span className="absolute start-5 bottom-5 flex h-14 w-14 items-center justify-center bg-accent text-ink transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="h-6 w-6 rtl:-scale-x-100" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-4 text-lg font-semibold leading-snug">{title}</p>
    </div>
  );
}
