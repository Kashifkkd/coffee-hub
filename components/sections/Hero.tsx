"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLenis } from "@/lib/lenis-provider";

const HEADLINE = "Coffee, crafted for the moment.";
const SUBTITLE =
  "A modern specialty café where every cup is slow-made and every seat is for staying.";

/** Transparent PNG — add your cup image as public/hero-cup.png */
const HERO_CUP = "/coffee-cup.png";

const HERO_BG_IMAGE =
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920&q=80";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const lenis = useLenis();
  const words = HEADLINE.split(" ");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden pb-24 pt-20 sm:pb-28 sm:pt-24 md:pb-32 md:pt-28"
    >
      {/* Background image — subtle ambiance */}
      <div className="absolute inset-0">
        <Image
          src={HERO_BG_IMAGE}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Layered gradients for depth and energy */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 30% 40%, rgba(180, 130, 90, 0.25) 0%, transparent 55%),
            radial-gradient(ellipse 60% 80% at 75% 60%, rgba(120, 80, 50, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 100% 100% at 50% 100%, rgba(45, 30, 20, 0.9) 0%, transparent 40%),
            linear-gradient(180deg, rgba(30, 20, 15, 0.85) 0%, rgba(50, 35, 25, 0.7) 40%, rgba(35, 25, 18, 0.9) 100%)
          `,
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-10 lg:gap-20 lg:px-12">
        {/* Content — left on desktop */}
        <div className="relative z-10 flex flex-col items-center text-center md:items-start md:text-left">
          <div className="overflow-hidden">
            <motion.h1
              className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--cream)] sm:text-5xl md:text-6xl lg:text-7xl"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.06, delayChildren: 0.3 },
                },
                hidden: {},
              }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  className="inline-block pr-[0.25em]"
                  variants={{
                    visible: { opacity: 1, y: 0 },
                    hidden: { opacity: 0, y: 28 },
                  }}
                  transition={{ duration: 0.65, ease }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </div>
          <motion.p
            className="mt-6 max-w-xl font-sans text-sm font-normal leading-relaxed tracking-wide text-[var(--cream)]/88 sm:mt-8 sm:text-base md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease }}
          >
            {SUBTITLE}
          </motion.p>
          <motion.div
            className="mt-10 flex w-full flex-wrap items-center justify-center gap-4 sm:mt-12 sm:gap-5 md:justify-start"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6, ease }}
          >
            <a
              href="#menu"
              data-cursor-magnetic
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo("#menu", { offset: 0 });
              }}
              className="inline-flex items-center justify-center rounded-full border-2 border-[var(--caramel)] bg-[var(--caramel)] px-8 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--espresso)] transition-all duration-300 hover:border-[var(--caramel-glow)] hover:bg-[var(--caramel-glow)] hover:shadow-xl hover:shadow-[var(--caramel)]/25"
            >
              View menu
            </a>
            <a
              href="#gallery"
              data-cursor-hover
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo("#gallery", { offset: 20 });
              }}
              className="inline-flex items-center justify-center rounded-full border-2 border-[var(--cream)]/50 bg-transparent px-8 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--cream)] transition-colors duration-300 hover:bg-[var(--cream)]/10"
            >
              Gallery
            </a>
          </motion.div>
        </div>

        {/* Transparent cup — right on desktop, bg shows through */}
        <motion.div
          className="relative flex aspect-[4/3] w-full items-center justify-center md:aspect-square"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease }}
        >
          <div className="relative h-full w-full min-h-[240px] md:min-h-[320px]">
            <Image
              src={HERO_CUP}
              alt="Coffee cup"
              fill
              className="object-contain object-center"
              sizes="(max-width: 768px) 80vw, 45vw"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-[10px] font-sans font-medium uppercase tracking-[0.3em] text-[var(--cream)]/50">
          Scroll
        </span>
        <motion.div
          className="h-10 w-px rounded-full bg-[var(--cream)]/40"
          animate={{ scaleY: [0.5, 1, 0.5], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
