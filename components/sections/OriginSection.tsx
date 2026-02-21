"use client";

import { motion } from "framer-motion";
import { Sprout, Flame, Coffee } from "lucide-react";

const PILLARS = [
  {
    title: "Single-origin focus",
    description:
      "We work with trusted farms and co-ops so every cup has a clear story — from crop to cup.",
    icon: Sprout,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=85",
  },
  {
    title: "Small-batch roasted",
    description:
      "Roasted in-house in small batches for consistency and freshness. No bulk, no compromise.",
    icon: Flame,
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80",
  },
  {
    title: "Brewed to order",
    description:
      "No batch brew sitting on the burner. Every cup is made when you order, the way you like it.",
    icon: Coffee,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=85",
  },
];

export function OriginSection() {
  return (
    <section
      id="origin"
      className="relative overflow-hidden bg-[var(--espresso)] py-20 md:py-24 lg:py-28"
    >
      {/* Layered background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(ellipse 90% 60% at 50% 0%, var(--caramel-glow) 0%, transparent 55%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, var(--caramel) 0%, transparent 35%),
                           radial-gradient(circle at 80% 70%, var(--espresso-soft) 0%, transparent 30%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-10 lg:px-12">
        <motion.header
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--caramel)]">
            From the source
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-semibold leading-[1.12] text-[var(--cream)] sm:text-4xl md:text-[2.85rem] lg:text-5xl">
            Quality you can taste
          </h2>
          <div className="mx-auto mt-5 h-px w-14 bg-[var(--caramel)]/40" />
          <p className="mx-auto mt-6 max-w-xl font-sans text-[15px] leading-[1.75] text-[var(--cream)]/85 md:text-base">
            Great coffee starts with great beans. We source carefully, roast with
            care, and brew with intention — so every sip lives up to the craft.
          </p>
        </motion.header>

        <ul className="mt-14 grid gap-6 sm:grid-cols-3 sm:gap-6 md:mt-20 md:gap-8">
          {PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group h-[35vh]"
              >
                <article
                  className="relative h-full overflow-visible rounded-2xl border border-[var(--cream)]/10 transition-colors duration-300 hover:border-[var(--caramel)]/25"
                  data-cursor-hover
                >
                  {/* Hover glow — on top of card, above content */}
                  <div
                    className="pointer-events-none absolute -top-px left-0 right-0 z-20 h-[2px] rounded-t-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, var(--caramel-glow), transparent)`,
                      boxShadow: "0 -2px 24px var(--caramel-glow), 0 0 12px var(--caramel-glow)",
                    }}
                    aria-hidden
                  />
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  {/* Blurry bg image */}
                  <div
                    className="absolute inset-0 scale-105"
                    style={{
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      filter: "blur(2px)",
                    }}
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-[var(--espresso)]/60"
                    aria-hidden
                  />
                  {/* Content */}
                  <div className="relative z-10 p-6 md:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--caramel)]/15 ring-1 ring-[var(--cream)]/5 transition-colors duration-300 group-hover:bg-[var(--caramel)]/25 group-hover:ring-[var(--caramel)]/20">
                    <Icon
                      className="size-6 text-[var(--caramel)]"
                      strokeWidth={1.6}
                      aria-hidden
                    />
                  </div>
                  <h3 className="mt-5 font-editorial text-xl font-semibold text-[var(--cream)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-[1.65] text-[var(--cream)]/75">
                    {item.description}
                  </p>
                  </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>

        <motion.p
          className="mt-12 text-center font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--cream)]/50 md:mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          The details make the difference
        </motion.p>
      </div>
    </section>
  );
}
