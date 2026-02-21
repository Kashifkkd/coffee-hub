"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85", alt: "Espresso" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85", alt: "Flat white" },
  { src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=85", alt: "Coffee beans" },
  { src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=85", alt: "Pour over" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85", alt: "Café seating" },
  { src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=85", alt: "Table" },
  { src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=85", alt: "Ambience" },
  { src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=85", alt: "Pastry" },
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=85", alt: "Interior" },
];

const GRID_CLASSES = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1 md:col-span-1 md:row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
];

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative w-full max-w-full px-5 py-28 sm:px-8 md:px-10 lg:px-12 bg-[var(--cream)]"
    >
      <motion.h2
        className="font-editorial text-4xl font-semibold text-black md:text-5xl lg:text-6xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        Moments
      </motion.h2>
      <motion.p
        className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-black/55"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 }}
      >
        A glimpse of what awaits
      </motion.p>

      <div className="mt-14 grid grid-cols-2 grid-rows-auto grid-flow-row-dense gap-4 md:grid-cols-4 md:gap-5">
        {IMAGES.map((img, i) => (
          <motion.button
            key={i}
            type="button"
            data-gallery-item
            className={cn(
              "relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--caramel)] focus:ring-offset-2 focus:ring-offset-[var(--espresso)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]",
              GRID_CLASSES[i]
            )}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.5 }}
            onClick={() => setSelected(i)}
          >
            <div className="relative h-full min-h-[160px] w-full md:min-h-[220px]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
              layoutId={`gallery-${selected}`}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={IMAGES[selected].src}
                alt={IMAGES[selected].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
            <button
              type="button"
              className="absolute right-6 top-6 flex size-12 items-center justify-center rounded-full bg-white/10 text-xl text-white/90 transition-colors hover:bg-white/20 hover:text-white"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
