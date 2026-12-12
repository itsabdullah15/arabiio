"use client";

import { useEffect, useState } from "react";

const tc = (f: number) => {
  const ff = f % 24;
  const s = Math.floor(f / 24) % 60;
  const m = Math.floor(f / 1440) % 60;
  return `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
};

// "REC" light with a live 24 fps timecode: a small production signal for the hero.
export default function RecTag({ label }: { label: string }) {
  const [f, setF] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    const iv = setInterval(() => setF(Math.floor(((performance.now() - t0) / 1000) * 24)), 100);
    return () => clearInterval(iv);
  }, []);
  return (
    <p dir="ltr" className="flex items-center gap-3 text-xs font-bold tracking-widest text-white/80 sm:text-sm">
      <b className="vf-rec" />
      REC
      <span className="tabular-nums text-white/50">{tc(f)}</span>
      <span className="hidden text-white/50 sm:inline">· {label}</span>
    </p>
  );
}
