"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const LERP = 0.12;
const TRAIL_LERP = 0.06;
const MAGNETIC_RADIUS = 72;

type CursorState = "default" | "hover" | "magnetic" | "gallery";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const trailPos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const magneticOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isTouch = "ontouchstart" in window;
    if (isTouch) return;

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    document.documentElement.classList.add("custom-cursor-active");

    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      pos.current.x += dx * LERP;
      pos.current.y += dy * LERP;

      const trailDx = pos.current.x - trailPos.current.x;
      const trailDy = pos.current.y - trailPos.current.y;
      trailPos.current.x += trailDx * TRAIL_LERP;
      trailPos.current.y += trailDy * TRAIL_LERP;

      const mx = pos.current.x + magneticOffset.current.x;
      const my = pos.current.y + magneticOffset.current.y;

      cursor.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      trail.style.transform = `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    const hoverables = document.querySelectorAll(
      "a, button, [data-cursor-hover], [data-cursor-magnetic], [data-gallery-item]"
    );
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (el.hasAttribute("data-cursor-magnetic")) setState("magnetic");
        else if (el.hasAttribute("data-gallery-item")) setState("gallery");
        else setState("hover");
      });
      el.addEventListener("mouseleave", () => {
        setState("default");
        magneticOffset.current = { x: 0, y: 0 };
      });
    });

    const magneticEls = document.querySelectorAll("[data-cursor-magnetic]");
    magneticEls.forEach((el) => {
      el.addEventListener("mousemove", (e: Event) => {
        const me = e as MouseEvent;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = me.clientX - cx;
        const dy = me.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < MAGNETIC_RADIUS) {
          const pull = 1 - dist / MAGNETIC_RADIUS;
          magneticOffset.current = {
            x: dx * pull * 0.35,
            y: dy * pull * 0.35,
          };
        } else {
          magneticOffset.current = { x: 0, y: 0 };
        }
      });
    });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [visible]);

  if (typeof window !== "undefined" && "ontouchstart" in window) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{ visibility: visible ? "visible" : "hidden" }}
      aria-hidden
    >
      {/* Trailing ring — smooth follow */}
      <div
        ref={trailRef}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <motion.div
          className="rounded-full border-2 border-[var(--caramel)]/40 bg-transparent"
          animate={{
            width: state === "gallery" ? 100 : state === "magnetic" ? 52 : state === "hover" ? 40 : 14,
            height: state === "gallery" ? 100 : state === "magnetic" ? 52 : state === "hover" ? 40 : 14,
            opacity: state === "default" ? 0.6 : 0.9,
          }}
          transition={{ type: "spring", damping: 22, stiffness: 350 }}
        />
      </div>

      {/* Main cursor dot — hidden when magnetic so "Go" shows */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--caramel)]/90 mix-blend-normal"
        animate={{
          width: state === "gallery" ? 8 : state === "magnetic" ? 0 : state === "hover" ? 8 : 6,
          height: state === "gallery" ? 8 : state === "magnetic" ? 0 : state === "hover" ? 8 : 6,
          opacity: state === "magnetic" ? 0 : state === "default" ? 0.85 : 1,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 400 }}
      />
      {state === "gallery" && (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--cream)]"
        >
          View
        </motion.span>
      )}
      {state === "magnetic" && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[9px] font-semibold uppercase tracking-widest text-[var(--espresso)]"
        >
          Go
        </motion.span>
      )}
    </div>
  );
}
