"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Tag, Menu, Gift, Percent, Coffee as CoffeeIcon, GraduationCap, Recycle, UtensilsCrossed, Sparkles, Wine } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLenis } from "@/lib/lenis-provider";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const LINKS = [
  { href: "#hero", label: "Welcome" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Stories" },
];

const OFFERS = [
  { text: "Free pastry with any espresso this week", icon: Gift },
  { text: "20% off whole beans — take the ritual home", icon: Percent },
  { text: "Happy hour 3–5 PM: half-price cold brew", icon: Wine },
  { text: "Student discount 15% with valid ID", icon: GraduationCap },
  { text: "Bring your own cup, save 10%", icon: Recycle },
  { text: "Weekend brunch: coffee + pastry combo", icon: UtensilsCrossed },
  { text: "Loyalty card: 10th cup on us", icon: Sparkles },
  { text: "Single-origin flight: taste three origins", icon: CoffeeIcon },
];

function scrollToAndClose(
  href: string,
  lenis: ReturnType<typeof useLenis>,
  onClose: () => void
) {
  onClose();
  // Scroll after drawer has closed so body overflow is restored and Lenis can scroll
  const t = setTimeout(() => {
    lenis?.scrollTo(href, { offset: -80 });
  }, 450);
  return () => clearTimeout(t);
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [offersOpen, setOffersOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const sections = LINKS.map((l) => l.href.replace("#", ""));
    const navOffset = 120;

    const updateActive = () => {
      setScrolled(typeof window !== "undefined" ? window.scrollY > 80 : false);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= navOffset && rect.bottom > navOffset) {
          setActiveId(sections[i]);
          return;
        }
      }
      let bestId = sections[0];
      let bestTop = -Infinity;
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= navOffset && rect.top > bestTop) {
          bestTop = rect.top;
          bestId = sections[i];
        }
      }
      setActiveId(bestId);
    };

    let rafId: number;
    const tick = () => {
      updateActive();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    updateActive();
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = () => setMobileOpen(false);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-5 py-4 transition-all duration-500 md:px-10 md:py-5 lg:px-12",
          scrolled || !isHome
            ? "bg-[var(--espresso)]/90 backdrop-blur-lg"
            : "bg-transparent"
        )}
        initial={false}
        animate={{
          boxShadow:
            scrolled || !isHome
              ? "0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.2)"
              : "0 0 0 transparent",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 font-editorial text-xl font-semibold tracking-tight text-[var(--cream)] md:text-2xl"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollToAndClose("#hero", lenis, () => setMobileOpen(false));
            }
          }}
        >
          <span className="flex size-9 items-center justify-center rounded-full border border-[var(--caramel)]/50 bg-[var(--caramel)]/10 md:size-10">
            <Coffee className="size-4 text-[var(--caramel)] md:size-5" />
          </span>
          Coffee Hub
        </Link>

        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={isHome ? href : `/${href}`}
              data-cursor-hover
              className="relative py-2.5 text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--cream)]/85 transition-colors duration-300 hover:text-[var(--cream)] hover:scale-105"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  lenis?.scrollTo(href, { offset: -80 });
                }
              }}
            >
              {label}
              <AnimatePresence>
                {activeId === href.slice(1) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-px bg-[var(--caramel)]"
                    initial={false}
                    transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  />
                )}
              </AnimatePresence>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          {/* Offers drawer — icon before hamburger */}
          <Drawer open={offersOpen} onOpenChange={setOffersOpen} direction="bottom">
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-label="View offers"
                aria-expanded={offersOpen}
                className="relative flex size-11 items-center justify-center rounded-xl text-[var(--cream)] transition-colors hover:bg-white/10 md:size-10"
              >
                <Tag className="size-5 md:size-5" />
                <span
                  className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[var(--caramel)] animate-offer-dot md:right-1 md:top-1"
                  aria-hidden
                />
              </button>
            </DrawerTrigger>
            <DrawerContent className="border-t-2 border-[var(--caramel)]/20 bg-[var(--cream-warm)] max-h-[85vh] rounded-t-3xl shadow-[0_-8px_40px_rgba(0,0,0,0.08)]">
              <div className="mx-auto mt-3 h-1.5 w-14 shrink-0 rounded-full bg-[var(--espresso)]/25" />
              <DrawerHeader className="pb-2 pt-1 text-center">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--caramel)]">
                  Limited time
                </span>
                <DrawerTitle className="mt-1 font-editorial text-3xl font-semibold text-[var(--espresso)]">
                  Current offers
                </DrawerTitle>
                <p className="mt-1 font-sans text-sm text-[var(--espresso)]/65">
                  Drop in and save
                </p>
              </DrawerHeader>
              <ul className="grid gap-2 px-5 pb-10 pt-2 md:px-8 md:gap-3">
                {OFFERS.map((offer, i) => {
                  const Icon = offer.icon;
                  return (
                    <li
                      key={i}
                      className="flex items-center gap-4 rounded-xl border border-[var(--espresso)]/10 bg-[var(--cream)]/60 px-4 py-3.5 shadow-sm transition-colors hover:border-[var(--caramel)]/20 hover:bg-[var(--cream)]/80"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--caramel)]/15 text-[var(--caramel)]">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-sans text-[15px] leading-snug text-[var(--espresso)]">
                        {offer.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </DrawerContent>
          </Drawer>

          {/* Mobile menu — full-screen drawer */}
          <Drawer open={mobileOpen} onOpenChange={setMobileOpen} direction="bottom">
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="flex size-11 items-center justify-center rounded-xl text-[var(--cream)] transition-colors hover:bg-white/10 md:hidden"
              >
                {mobileOpen ? (
                  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <Menu className="size-6" />
                )}
              </button>
            </DrawerTrigger>
            <DrawerContent
              className="h-[100dvh] max-h-[100dvh] rounded-none border-0 bg-[var(--espresso)] [&>div:first-of-type]:hidden"
              aria-label="Mobile menu"
            >
              <DrawerHeader className="sr-only">
                <DrawerTitle>Navigation menu</DrawerTitle>
              </DrawerHeader>
              <div className="mx-auto mt-6 h-1.5 w-12 shrink-0 rounded-full bg-[var(--cream)]/30" />
              <nav className="flex flex-1 flex-col justify-center gap-2 px-8 pb-24 pt-8">
                {LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={isHome ? href : `/#${href.slice(1)}`}
                    className={cn(
                      "relative rounded-xl py-4 pl-5 pr-5 text-left font-editorial text-xl font-medium tracking-wide text-[var(--cream)] transition-colors hover:bg-white/10",
                      isHome && activeId === href.slice(1) && "bg-white/5"
                    )}
                    onClick={(e) => {
                      if (isHome) {
                        e.preventDefault();
                        setMobileOpen(false);
                        setTimeout(() => {
                          lenis?.scrollTo(href, { offset: -80 });
                        }, 450);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                  >
                    {activeId === href.slice(1) && (
                      <span className="absolute left-0 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded-full bg-[var(--caramel)]" />
                    )}
                    {label}
                  </Link>
                ))}
              </nav>
            </DrawerContent>
          </Drawer>
        </div>
      </motion.header>
    </>
  );
}
