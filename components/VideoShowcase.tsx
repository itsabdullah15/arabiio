"use client";

import { useState } from "react";
import YouTube from "./YouTube";

type V = { id: string; title: string };

// One big player and a playlist; picking a video swaps the player.
export default function VideoShowcase({ videos, play, nowLabel, soon, placeholders = 2 }: { videos: V[]; play: string; nowLabel: string; soon: string; placeholders?: number }) {
  const [i, setI] = useState(0);
  const cur = videos[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
      <div>
        <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-accent">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 bg-accent" />
          </span>
          {nowLabel}
        </p>
        <YouTube key={cur.id} id={cur.id} title={cur.title} play={play} />
      </div>
      <ol className="divide-y divide-white/15 border-y border-white/15 self-start">
        {videos.map((v, k) => (
          <li key={v.id}>
            <button
              type="button"
              onClick={() => setI(k)}
              aria-current={k === i}
              className={`vs-item group relative flex w-full items-center gap-4 py-4 pe-2 text-start transition-colors ${k === i ? "text-white" : "text-white/55 hover:text-white"}`}
            >
              <span className={`absolute inset-y-0 start-0 w-1 origin-top bg-accent transition-transform duration-500 ${k === i ? "scale-y-100" : "scale-y-0"}`} aria-hidden />
              <span className="ps-4 text-sm font-bold tabular-nums">{String(k + 1).padStart(2, "0")}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" className="h-16 w-28 shrink-0 object-cover" />
              <span className="text-[15px] font-semibold leading-snug">{v.title}</span>
            </button>
          </li>
        ))}
        {Array.from({ length: placeholders }, (_, k) => (
          <li key={`p${k}`} aria-hidden className="flex items-center gap-4 py-4 text-white/30">
            <span className="ps-4 text-sm font-bold tabular-nums">{String(videos.length + k + 1).padStart(2, "0")}</span>
            <span className="flex h-16 w-28 shrink-0 items-center justify-center border border-dashed border-white/25 text-xl">▶</span>
            <span className="text-[15px] font-semibold">{soon}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
