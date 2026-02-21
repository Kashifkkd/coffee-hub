"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=85";

const TITLE = "Crafted for the moment";
const BODY =
  "Every cup is designed to slow time. From single-origin pour overs to our house espresso blend, we focus on what we do best: coffee, made with care. A place to stay, with comfortable seats and the kind of ambience that makes you forget to check the time.";

export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.4], [40, -20]);
  const opacity = useTransform(scrollYProgress, [0.15, 0.4], [0.6, 1]);

  return (
    <section
      ref={sectionRef}
      id="signature"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--espresso)]"
    >
      <div className="absolute inset-0">
        <motion.div className="absolute inset-0" style={{ y }}>
          <Image
            src={IMAGE_URL}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.4) 100%)",
          }}
        />
      </div>

      <motion.div
        className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-24 text-center sm:px-8 sm:py-28 md:px-12"
        style={{ opacity }}
      >
        <motion.h2
          className="font-editorial text-4xl font-semibold leading-tight text-[var(--cream)] sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {TITLE}
        </motion.h2>
        <motion.p
          className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[var(--cream)]/90 sm:mt-8 sm:text-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          {BODY}
        </motion.p>
      </motion.div>
    </section>
  );
}
