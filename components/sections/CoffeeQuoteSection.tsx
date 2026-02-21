"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const QUOTE =
  "Coffee is a language in itself. A pause. A breath. A small ritual that makes the day feel like it can wait.";
const ATTRIBUTION = "— For everyone who finds peace in a cup";

export function CoffeeQuoteSection() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--espresso)] py-20 md:py-28"
      aria-label="Quote"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 50% at 50% 50%, var(--caramel-glow) 0%, transparent 60%)`,
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-10 lg:px-12">
        <motion.blockquote
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Quote
            className="mx-auto mb-6 size-12 text-[var(--cream)]/30 md:size-14"
            strokeWidth={1}
            aria-hidden
          />
          <span className="block font-editorial text-3xl font-medium leading-[1.25] text-[var(--cream)] sm:text-4xl md:text-[3rem]">
            &ldquo;{QUOTE}&rdquo;
          </span>
          <footer className="mt-8 font-sans text-sm font-medium uppercase tracking-[0.2em] text-[var(--cream)]/80">
            {ATTRIBUTION}
          </footer>
          <div
            className="mx-auto mt-10 h-px w-20 bg-[var(--cream)]/25"
            aria-hidden
          />
        </motion.blockquote>
      </div>
    </section>
  );
}
