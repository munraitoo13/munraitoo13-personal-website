"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";

export function HeroInteractiveBackdrop({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${springX}px ${springY}px, rgba(255, 255, 255, 0.14), transparent 65%)`;

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsFinePointer(mq.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setIsFinePointer(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const enabled = !shouldReduceMotion && isFinePointer;

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!enabled) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = Math.round(event.clientX - rect.left);
      const y = Math.round(event.clientY - rect.top);
      mouseX.set(x);
      mouseY.set(y);
      setCoords({ x, y });
      if (!isHovering) setIsHovering(true);
    },
    [enabled, isHovering, mouseX, mouseY],
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const pad = (val: number) => String(Math.max(0, val)).padStart(4, "0");

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="tui-hero-surface relative overflow-hidden border-b border-white/25 pt-16"
    >
      {enabled && (
        <div
          aria-hidden="true"
          className={cnBackdrop(isHovering)}
        >
          <motion.div
            style={{ background: spotlightBg }}
            className="absolute inset-0"
          />
          <motion.div
            style={{ x: springX }}
            className="absolute top-0 bottom-0 left-0 w-px bg-white/20"
          />
          <motion.div
            style={{ y: springY }}
            className="absolute top-0 right-0 left-0 h-px bg-white/20"
          />
        </div>
      )}

      <div className="relative z-10">{children}</div>

      {enabled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-6 bottom-14 z-10 hidden font-mono text-[10px] tracking-[0.12em] text-white/65 tabular-nums transition-opacity duration-200 lg:flex ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        >
          X {pad(coords.x)} · Y {pad(coords.y)}
        </div>
      )}
    </section>
  );
}

function cnBackdrop(visible: boolean) {
  return `pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${
    visible ? "opacity-100" : "opacity-0"
  }`;
}
