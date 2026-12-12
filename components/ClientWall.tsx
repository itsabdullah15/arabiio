"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type Client = { name: string; file: string };

// Semitone steps of a pentatonic scale, so moving across the wall plays a soft melody instead of random noise.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

// A wall of client logos. Pointing at one tilts it toward the cursor, lights it yellow and plays a soft note.
// Browsers only allow sound after the visitor has clicked or tapped once, so the first hover can be silent.
export default function ClientWall({ items, soundOn, soundOff, soundEnable }: { items: Client[]; soundOn: string; soundOff: string; soundEnable: string }) {
  const [sound, setSound] = useState(true);
  const [ready, setReady] = useState(false); // true once the browser has allowed audio
  const ctx = useRef<AudioContext | null>(null);
  const soundRef = useRef(true);
  const readyAtGestureStart = useRef(false);

  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  const ensure = () => {
    if (!ctx.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      const c = new AC();
      c.onstatechange = () => setReady(c.state === "running");
      ctx.current = c;
    }
    return ctx.current;
  };

  // The first click, key press or tap anywhere on the page unlocks audio. Browsers do not allow it earlier.
  useEffect(() => {
    const unlock = () => {
      ensure()?.resume().catch(() => {});
    };
    // Remember whether audio was already running when a click began, so the button knows if this click is the unlocking one.
    const mark = () => {
      readyAtGestureStart.current = ctx.current?.state === "running";
    };
    const ev = ["pointerdown", "keydown", "touchstart"] as const;
    ev.forEach((e) => window.addEventListener(e, unlock, { once: true, passive: true }));
    window.addEventListener("pointerdown", mark, { capture: true, passive: true });
    return () => {
      ev.forEach((e) => window.removeEventListener(e, unlock));
      window.removeEventListener("pointerdown", mark, { capture: true });
      if (ctx.current) {
        ctx.current.onstatechange = null;
        ctx.current.close().catch(() => {});
        ctx.current = null;
      }
    };
  }, []);

  const play = (c: AudioContext, i: number) => {
    const t = c.currentTime;
    const f = 392 * 2 ** (SCALE[i % SCALE.length] / 12);
    const out = c.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.09, t + 0.008);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    out.connect(c.destination);
    ([["sine", f, 1], ["triangle", f * 2, 0.25]] as const).forEach(([type, hz, vol]) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(hz, t);
      g.gain.value = vol;
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.55);
    });
  };

  // Plays a note for tile i. If audio is not running yet, ask the browser to start it; that works whenever the page
  // has already had a click or key press, and silently does nothing otherwise.
  const note = (i: number) => {
    if (!soundRef.current) return;
    const c = ensure();
    if (!c) return;
    if (c.state === "running") play(c, i);
    else c.resume().then(() => c.state === "running" && soundRef.current && play(c, i)).catch(() => {});
  };

  const toggle = () => {
    const c = ensure();
    if (!c) return;
    // First click only turns the sound on (it was never really on yet); after that it switches on and off.
    if (!readyAtGestureStart.current) {
      readyAtGestureStart.current = true;
      setSound(true);
      soundRef.current = true;
      c.resume().then(() => play(c, 5)).catch(() => {});
      return;
    }
    const next = !sound;
    setSound(next);
    soundRef.current = next;
    if (next) play(c, 5);
  };

  const tilt = (e: React.PointerEvent<HTMLLIElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 16}deg`);
  };
  const rest = (e: React.PointerEvent<HTMLLIElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <div>
      <div className="mb-8 flex justify-end">
        <button
          type="button"
          aria-pressed={ready && sound}
          onClick={toggle}
          className={`flex items-center gap-3 border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors hover:border-accent hover:text-accent ${ready ? "border-white/30 text-white" : "border-accent text-accent"}`}
        >
          {!ready ? (
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 bg-accent" />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              {sound ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
            </svg>
          )}
          {!ready ? soundEnable : sound ? soundOn : soundOff}
        </button>
      </div>
      <ul className="cw-grid grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-7">
        {items.map((c, i) => (
          <li
            key={c.file}
            className="cw-tile group relative"
            onPointerEnter={() => note(i)}
            onPointerMove={tilt}
            onPointerLeave={rest}
          >
            <Reveal delay={(i % 7) * 70 + Math.floor(i / 7) * 120}>
              <div className="cw-face relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
                <Image src={`/clients/${c.file}`} alt={c.name} width={371} height={191} loading="lazy" className="cw-logo h-auto max-h-[58%] w-auto max-w-[82%] object-contain" />
                <span className="cw-name absolute inset-x-0 bottom-0 px-2 pb-2.5 text-center text-[11px] font-bold uppercase leading-tight tracking-wide text-ink">{c.name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
