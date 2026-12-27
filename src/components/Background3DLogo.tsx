"use client";

import { useEffect, useRef } from "react";

const DEPTH = 14;

export default function Background3DLogo() {
  const logoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let lastMove = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx;
      targetY = ny;
      lastMove = performance.now();
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (now: number) => {
      // Fall back to a gentle idle sway if the cursor hasn't moved recently
      if (now - lastMove > 3000) {
        const t = now / 1000;
        targetX = Math.sin(t * 0.6) * 0.45;
        targetY = Math.cos(t * 0.4) * 0.25;
      }

      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      if (logoRef.current) {
        const rotY = curX * 26;
        const rotX = -curY * 18;
        const shiftX = curX * 28;
        const shiftY = curY * 20;
        logoRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }

      if (glowRef.current) {
        const gx = 50 + curX * 25;
        const gy = 50 + curY * 25;
        glowRef.current.style.background = `radial-gradient(600px circle at ${gx}% ${gy}%, rgba(59,130,246,0.10), rgba(147,51,234,0.06) 40%, transparent 70%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden select-none"
      style={{ perspective: "1000px" }}
    >
      <div ref={glowRef} className="absolute inset-0 transition-opacity duration-500" />

      <div
        ref={logoRef}
        className="opacity-[0.09] dark:opacity-[0.11] will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="relative font-mono font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight whitespace-nowrap"
          style={{ transformStyle: "preserve-3d" }}
        >
          {Array.from({ length: DEPTH }, (_, idx) => {
            const z = -(DEPTH - idx) * 1.5;
            return (
              <span
                key={idx}
                className="absolute inset-0 flex items-center justify-center"
                style={{ transform: `translateZ(${z}px)` }}
              >
                <span className="text-[#1d3f8f]">&lt;</span>
                <span className="text-[#2b3a6b]">DULLA.</span>
                <span className="text-[#4a1a8a]">404</span>
                <span className="text-[#1d3f8f] ml-[0.28em]">/&gt;</span>
              </span>
            );
          })}
          <span
            className="relative flex items-center justify-center"
            style={{ transform: "translateZ(0px)" }}
          >
            <span className="text-accent">&lt;</span>
            <span className="text-foreground">DULLA.</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              404
            </span>
            <span className="text-accent ml-[0.28em]">/&gt;</span>
          </span>
        </div>
      </div>
    </div>
  );
}
