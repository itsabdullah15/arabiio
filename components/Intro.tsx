"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Phase = "run" | "out" | "done";

const tc = (f: number) => {
  const ff = f % 24;
  const s = Math.floor(f / 24) % 60;
  return `00:00:${String(s).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
};

// Opening sequence: REC light and timecode, logo rises out of a mask, then the screen splits open like a shutter.
// The inline script in the layout adds `intro-on` to <html> before first paint when it should play.
export default function Intro() {
  const [phase, setPhase] = useState<Phase>("run");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-on")) {
      const t0 = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t0);
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const iv = setInterval(() => setFrame(Math.floor(((performance.now() - start) / 1000) * 24)), 42);
    const t1 = setTimeout(() => setPhase("out"), 900);
    const t2 = setTimeout(() => {
      document.body.style.overflow = prev;
      setPhase("done");
    }, 1500);
    const t3 = setTimeout(() => root.classList.remove("intro-on"), 3000);
    return () => {
      clearInterval(iv);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = prev;
    };
  }, []);

  if (phase === "done") return null;
  return (
    <div aria-hidden className={`intro ${phase === "out" ? "is-out" : ""}`}>
      <div className="intro-half intro-top" />
      <div className="intro-half intro-bot" />
      <div className="intro-seam" />
      <div className="intro-ui" dir="ltr">
        <div className="intro-rec flex items-center gap-2 text-sm font-bold tracking-widest text-white">
          <span className="intro-rec-dot" />
          REC
        </div>
        <div className="intro-tc text-sm font-semibold tabular-nums tracking-widest text-white/70">{tc(frame)}</div>
        <div className="intro-corner intro-c1" /><div className="intro-corner intro-c2" /><div className="intro-corner intro-c3" /><div className="intro-corner intro-c4" />
      </div>
      <div className="intro-logo-wrap">
        <div className="intro-logo">
          <Image src="/logo-white.png" alt="" width={421} height={255} priority className="h-auto w-44 sm:w-60" />
        </div>
        <div className="intro-underline" />
      </div>
    </div>
  );
}
