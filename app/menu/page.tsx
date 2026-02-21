"use client";

import { LenisProvider } from "@/lib/lenis-provider";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MENU_CATEGORIES } from "@/lib/menu-data";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MenuPage() {
  return (
    <LenisProvider>
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen bg-[var(--cream-warm)] pt-24 pb-16 md:pt-28">
        <div className="mx-auto max-w-5xl px-5 md:px-10 lg:px-12">
          <motion.header
            className="text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-editorial text-4xl font-semibold text-[var(--espresso)] sm:text-5xl md:text-6xl">
              Full menu
            </h1>
            <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--espresso)]/55 sm:mt-3">
              Our curated selection of coffee and pastries
            </p>
            <Link
              href="/#menu"
              className="mt-6 inline-block font-sans text-sm font-medium text-[var(--caramel)] underline-offset-4 hover:underline"
            >
              ← Back to home
            </Link>
          </motion.header>

          <ul className="mt-14 space-y-16 md:mt-20 md:space-y-24">
            {MENU_CATEGORIES.map((category, index) => (
              <motion.li
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="scroll-mt-28"
              >
                <article className="overflow-hidden rounded-2xl bg-[var(--cream)] shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:rounded-3xl md:flex md:min-h-[280px]">
                  <div className="relative h-52 w-full shrink-0 md:h-auto md:w-80 lg:w-96">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 384px"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[var(--espresso)]/40 to-transparent md:from-transparent md:via-transparent md:to-transparent"
                      aria-hidden
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                    <h2 className="font-editorial text-2xl font-semibold text-[var(--espresso)] sm:text-3xl">
                      {category.name}
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--espresso)]/75 sm:text-base">
                      {category.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-sans text-sm text-[var(--espresso)]/85">
                      {category.details.map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-[var(--caramel)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="mt-16 text-center md:mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/#menu"
              className="inline-block rounded-full border border-[var(--espresso)]/25 bg-[var(--cream)] px-6 py-3 font-sans text-sm font-medium uppercase tracking-[0.15em] text-[var(--espresso)] transition-colors hover:border-[var(--caramel)]/50 hover:bg-[var(--caramel)]/10"
            >
              Back to home
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </LenisProvider>
  );
}
