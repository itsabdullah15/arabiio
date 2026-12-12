"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js is large, so it is downloaded only when the scene is about to scroll into view.
const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

type Props = { variant: "strip" | "orbit"; tone?: "dark" | "light"; className?: string };

export default function Scene(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={props.className}>{near && <Scene3D {...props} className="h-full w-full" />}</div>;
}
