"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = { variant: "strip" | "orbit"; tone?: "dark" | "light"; className?: string };

const YELLOW = 0xfdc13a;

// Small brand scene: a helix of video frames ("strip") or a ring of portrait frames ("orbit").
// Reacts to scroll and to the mouse, pauses off screen, and draws one still frame for reduced motion.
export default function Scene3D({ variant, tone = "dark", className = "" }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = tone === "dark" ? 0xffffff : 0x182433;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const group = new THREE.Group();
    scene.add(group);

    const disposables: { dispose: () => void }[] = [];
    const frame = (w: number, h: number, filled: boolean) => {
      const geo = new THREE.PlaneGeometry(w, h);
      disposables.push(geo);
      const m = new THREE.Group();
      if (filled) {
        const mat = new THREE.MeshBasicMaterial({ color: YELLOW, side: THREE.DoubleSide });
        disposables.push(mat);
        m.add(new THREE.Mesh(geo, mat));
      } else {
        const edges = new THREE.EdgesGeometry(geo);
        const mat = new THREE.LineBasicMaterial({ color: line, transparent: true, opacity: 0.85 });
        disposables.push(edges, mat);
        m.add(new THREE.LineSegments(edges, mat));
      }
      return m;
    };

    if (variant === "strip") {
      camera.position.set(0, 0.6, 9);
      const n = 22;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 4;
        const f = frame(1.6, 0.9, i % 4 === 0);
        f.position.set(Math.cos(a) * 2.6, (i / n - 0.5) * 5.2, Math.sin(a) * 2.6);
        f.rotation.y = -a + Math.PI / 2;
        group.add(f);
      }
    } else {
      camera.position.set(0, 0.8, 8.5);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const f = frame(1.0, 1.78, i % 2 === 0);
        f.position.set(Math.cos(a) * 2.7, 0, Math.sin(a) * 2.7);
        f.rotation.y = -a + Math.PI / 2;
        group.add(f);
      }
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshBasicMaterial({ color: YELLOW }));
      const cubeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(cube.geometry), new THREE.LineBasicMaterial({ color: 0x182433 }));
      cube.add(cubeEdges);
      cube.name = "core";
      disposables.push(cube.geometry, cube.material as THREE.Material, cubeEdges.geometry, cubeEdges.material as THREE.Material);
      group.add(cube);
    }

    let w = 1;
    let h = 1;
    const resize = () => {
      w = el.clientWidth || 1;
      h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    };

    let mx = 0;
    let my = 0;
    let sy = 0;
    let rot = 0;
    let tiltX = 0;
    let tiltY = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();

    function draw() {
      renderer.render(scene, camera);
    }
    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = window.scrollY * 0.0022;
      sy += (target - sy) * 0.08;
      rot += dt * (variant === "strip" ? 0.25 : 0.35);
      tiltX += (my * 0.35 - tiltX) * 0.06;
      tiltY += (mx * 0.5 - tiltY) * 0.06;
      group.rotation.y = rot + sy * 2.2 + tiltY;
      group.rotation.x = tiltX * 0.6 + (variant === "orbit" ? 0.25 : 0);
      const core = group.getObjectByName("core");
      if (core) {
        core.rotation.x += dt * 0.8;
        core.rotation.y += dt * 0.6;
      }
      draw();
    }

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(tick);
    } else {
      group.rotation.y = 0.6;
      draw();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", onMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant, tone]);

  return <div ref={host} aria-hidden className={className} />;
}
