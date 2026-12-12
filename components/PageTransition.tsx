"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "in" | "out";

// A yellow curtain with the logo wipes up over the page, the route changes underneath, then it wipes away.
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const target = useRef<string | null>(null);
  const startedAt = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const set = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Route finished changing: lift the curtain.
  useEffect(() => {
    if (phaseRef.current !== "in" || !target.current) return;
    if (pathname !== new URL(target.current, location.href).pathname) return;
    target.current = null;
    window.scrollTo(0, 0);
    later(() => {
      set("out");
      later(() => set("idle"), 450);
    }, Math.max(0, 300 - (performance.now() - startedAt.current)));
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (phaseRef.current !== "idle") return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.closest("[data-drag]")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page or hash jump: let the browser handle it
      e.preventDefault();
      target.current = url.pathname + url.search + url.hash;
      set("in");
      startedAt.current = performance.now();
      router.push(target.current);
      // safety: never leave the curtain stuck
      later(() => {
        if (phaseRef.current === "in") {
          set("out");
          later(() => set("idle"), 450);
        }
      }, 3000);
    };
    document.addEventListener("click", onClick, true);
    const t = timers.current;
    return () => {
      document.removeEventListener("click", onClick, true);
      t.forEach(clearTimeout);
    };
  }, [router]);

  return (
    <div aria-hidden className={`page-curtain ${phase === "idle" ? "" : phase === "in" ? "is-in" : "is-out"}`}>
      <Image src="/curtain-logo.png" alt="" width={480} height={270} priority className="curtain-logo h-auto w-36 sm:w-44" />
    </div>
  );
}
