"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MENU_CATEGORIES } from "@/lib/menu-data";

const CATEGORIES = MENU_CATEGORIES.map((c) => ({
  name: c.name,
  image: c.image,
  items: c.items,
}));

const CARD_WIDTH = 320;
const GAP = 24;
const DURATION_MS = 24000; // full cycle per set of cards — slower

export function FeaturedMenu() {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const duplicated = [...CATEGORIES, ...CATEGORIES];
  const singleSetWidth = CATEGORIES.length * CARD_WIDTH + (CATEGORIES.length - 1) * GAP;
  const totalWidth = duplicated.length * CARD_WIDTH + (duplicated.length - 1) * GAP;
  const cardStep = (CARD_WIDTH + GAP);

  // Sync active dot with scroll position
  useMotionValueEvent(x, "change", (latest) => {
    const offset = Math.abs(latest);
    const progress = (offset % singleSetWidth) / singleSetWidth;
    const idx = Math.min(
      Math.floor(progress * CATEGORIES.length),
      CATEGORIES.length - 1
    );
    setActiveIndex(idx);
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ro = new ResizeObserver(() => {});
    ro.observe(track);

    let start: number | null = null;
    let rafId: number;
    const speed = singleSetWidth / DURATION_MS;

    const tick = (t: number) => {
      if (start === null) start = t;
      if (isPaused) {
        start = t - Math.abs(x.get()) / speed;
        rafId = requestAnimationFrame(tick);
        return;
      }
      let elapsed = t - start;
      if (elapsed * speed >= singleSetWidth) {
        start = t;
        elapsed = 0;
      }
      const offset = elapsed * speed;
      x.set(-offset);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [singleSetWidth, x, isPaused]);

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[var(--cream-warm)] py-12 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-12">
        <motion.h2
          className="font-editorial text-4xl font-semibold text-[var(--espresso)] sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Our menu
        </motion.h2>
        <motion.p
          className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--espresso)]/55"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Our curated selection of coffee and pastries
        </motion.p>
      </div>

      <div
        ref={trackRef}
        className="relative mt-10 h-[420px] w-full overflow-hidden md:mt-14 px-20"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="absolute left-0 top-0 flex h-full gap-6 pl-5 md:pl-10 lg:pl-12"
          style={{
            x,
            width: totalWidth,
          }}
        >
          {duplicated.map((cat, i) => (
            <MenuCard key={`${cat.name}-${i}`} category={cat} />
          ))}
        </motion.div>
      </div>

      {/* Dots + pause button + View more */}
      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center gap-6 px-5 md:px-10 lg:px-12">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {CATEGORIES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                className="rounded-full p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--caramel)] focus:ring-offset-2"
                onClick={() => {
                  setIsPaused(true);
                  const offset = i * cardStep;
                  x.set(-offset);
                }}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    activeIndex === i
                      ? "h-2.5 w-2.5 bg-[var(--caramel)]"
                      : "h-2 w-2 bg-[var(--espresso)]/30 hover:bg-[var(--espresso)]/50"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={isPaused ? "Resume carousel" : "Pause carousel"}
            onClick={() => setIsPaused((p) => !p)}
            className="ml-2 flex size-9 items-center justify-center rounded-full border border-[var(--espresso)]/20 transition-colors hover:border-[var(--caramel)]/50 hover:bg-[var(--caramel)]/10"
          >
            {isPaused ? (
              <svg className="size-4 text-[var(--espresso)]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg className="size-4 text-[var(--espresso)]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            )}
          </button>
        </div>
        <Link
          href="/menu"
          className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-[var(--caramel)] underline-offset-4 transition-colors hover:text-[var(--espresso)] hover:underline"
        >
          View more
        </Link>
      </div>
    </section>
  );
}

function MenuCard({ category }: { category: (typeof CATEGORIES)[0] }) {
  return (
    <div
      className="group relative h-full w-[280px] shrink-0 overflow-hidden rounded-2xl bg-[var(--espresso-soft)] shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:w-[320px] sm:rounded-3xl"
      data-cursor-hover
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="320px"
      />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 45%, transparent 70%)",
          boxShadow: "inset 0 0 60px rgba(255,235,210,0.06)",
        }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[var(--espresso)]/80 via-transparent to-transparent"
        style={{ opacity: 0.85 }}
      />
      <div className="absolute inset-x-0 bottom-0 p-5 text-[var(--cream)] sm:p-6">
        <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
          {category.name}
        </h3>
        <p className="mt-1 font-sans text-xs tracking-wide opacity-90 sm:mt-1.5 sm:text-sm">
          {category.items}
        </p>
      </div>
    </div>
  );
}
