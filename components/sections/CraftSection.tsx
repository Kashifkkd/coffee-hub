"use client";

import { motion } from "framer-motion";

export function CraftSection() {
  return (
    <section
      id="craft"
      className="relative overflow-hidden bg-[var(--cream)] py-10 md:py-10"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 50%, var(--caramel) 0%, transparent 50%),
                           radial-gradient(circle at 75% 50%, var(--espresso-soft) 0%, transparent 40%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16 lg:gap-20">
          {/* Video — left */}
          <motion.div
            className="relative order-2 md:order-1"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
              {/* Frame / shadow treatment */}

              <div className="relative overflow-hidden">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-[4/3] w-full object-cover"
                  preload="auto"
                >
                  <source src="/coffee.mp4" type="video/mp4" />
                </video>
                {/* Subtle edge gradient for depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.08) 100%)",
                  }}
                />
              </div>
          </motion.div>

          {/* Content — right */}
          <motion.div
            className="relative order-1 md:order-2 flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mb-4 inline-block font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--caramel)]">
              Our craft
            </span>
            <h2 className="font-editorial text-3xl font-semibold leading-[1.15] text-[var(--espresso)] sm:text-4xl md:text-[2.75rem] lg:text-5xl">
              A sip of something real
            </h2>
            <div className="mt-6 h-px w-12 bg-[var(--caramel)]/40" />
            <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.75] text-[var(--espresso)]/80 md:text-base">
              Our rotating cup and floating beans are a small nod to the craft
              behind every cup — slow, intentional, and made for the moment.
            </p>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[var(--espresso)]/65">
              Each pour tells a story. We take our time so you can take yours.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
