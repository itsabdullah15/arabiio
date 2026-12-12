"use client";

import { useState } from "react";

// Local thumbnail first; the Vimeo player loads only on click so the page stays fast.
export default function VimeoCard({ id, title, play, vertical }: { id: string; title: string; play: string; vertical?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <div className="group">
      <div className={`relative overflow-hidden bg-ink ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
        {on ? (
          <iframe
            src={`https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`${play}: ${title}`} className="absolute inset-0 block h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/vimeo/${id}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-ink/25 transition-colors duration-300 group-hover:bg-ink/0" />
            <span className="absolute start-4 bottom-4 flex h-12 w-12 items-center justify-center bg-accent text-ink transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:-scale-x-100" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-base font-semibold leading-snug">{title}</p>
    </div>
  );
}
