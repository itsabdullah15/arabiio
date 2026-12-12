"use client";

import { useRef } from "react";

// Big logo for the footer. Idle it is a faint outline of the page; a yellow spotlight follows the pointer and fills the logo it passes over.
export default function FooterMark() {
  const box = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    el.style.setProperty("--on", "1");
  };
  const leave = () => box.current?.style.setProperty("--on", "0");
  return (
    <div ref={box} aria-hidden onPointerMove={move} onPointerLeave={leave} className="foot-mark relative mx-auto w-full max-w-5xl select-none">
      <div className="foot-mark-base" />
      <div className="foot-mark-lit"><div className="foot-mark-fill" /></div>
    </div>
  );
}
