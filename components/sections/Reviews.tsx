"use client";

import { useState } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import Image from "next/image";

const REVIEWS = [
  {
    quote:
      "The flat white here ruined every other coffee for me. Cozy corner, warm light — I could sit for hours.",
    name: "Priya M.",
    tag: "Regular",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
  },
  {
    quote:
      "Came for the coffee, stayed for the vibe. Single-origin pour over was exceptional. Will definitely be back.",
    name: "Alex K.",
    tag: "First visit",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
  },
  {
    quote:
      "Finally a place that gets it. Great coffee, great light, and the baristas actually remember your order.",
    name: "Jordan L.",
    tag: "Regular",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80",
  },
  {
    quote:
      "Perfect spot for a slow morning. The pastries are fresh, and the ambience feels like a second home.",
    name: "Samira R.",
    tag: "First visit",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80",
  },
  {
    quote:
      "Best coffee in town. The cold brew and the evening light through the windows — chef's kiss.",
    name: "Rohan S.",
    tag: "Regular",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
  },
];

const CARD_WIDTH = 360;
const CARD_MIN_HEIGHT = 300;
const GAP = 28;
const DURATION = 48;

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ReviewCard({
  quote,
  name,
  tag,
  rating,
  image,
}: (typeof REVIEWS)[0]) {
  return (
    <article
      className="group relative flex shrink-0 flex-col overflow-hidden rounded-3xl bg-white p-0 shadow-[0_2px 20px_-4px_rgba(0,0,0,0.08)] ring-1 ring-[var(--espresso)]/6 transition-all duration-300 hover:shadow-[0_20px 50px_-12px_rgba(0,0,0,0.15)] hover:ring-[var(--caramel)]/20"
      style={{ width: CARD_WIDTH, minHeight: CARD_MIN_HEIGHT }}
    >
      {/* Top: author row */}
      <div className="flex items-center gap-4 px-8 pt-8">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--cream-warm)] ring-offset-2">
          <Image
            src={image}
            alt=""
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="font-sans text-base font-semibold text-[var(--espresso)]">
            {name}
          </p>
          <span className="inline-block mt-0.5 rounded-full bg-[var(--caramel)]/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[var(--caramel)]">
            {tag}
          </span>
        </div>
        <div
          className="ml-auto flex gap-0.5"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from({ length: rating }).map((_, j) => (
            <StarIcon key={j} className="size-4 text-[var(--caramel)]" />
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="flex-1 px-8 py-6">
        <p className="font-editorial text-[19px] leading-[1.6] text-[var(--espresso)]/90">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Bottom accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--caramel)]/30 via-[var(--caramel)]/60 to-[var(--caramel)]/30" />
    </article>
  );
}

export function Reviews() {
  const [isPaused, setIsPaused] = useState(false);
  const x = useMotionValue(0);
  const duplicated = [...REVIEWS, ...REVIEWS];
  const totalWidth = duplicated.length * CARD_WIDTH + (duplicated.length - 1) * GAP;
  const offset = totalWidth / 2;

  useAnimationFrame((_, delta) => {
    if (isPaused) return;
    const velocity = totalWidth / (DURATION * 1000);
    x.set(x.get() - velocity * delta);
    if (x.get() <= -offset) x.set(x.get() + offset);
  });

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-b from-[var(--cream-warm)] via-[var(--cream)] to-[var(--cream-warm)] py-20 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.header
          className="text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-[var(--caramel)]">
            Testimonials
          </span>
          <h2 className="mt-4 font-editorial text-4xl font-semibold tracking-tight text-[var(--espresso)] sm:text-5xl md:text-6xl">
            What people are saying
          </h2>
          <p className="mt-5 max-w-xl mx-auto font-sans text-base text-[var(--espresso)]/80">
            Honest words from the people who make our space what it is.
          </p>
        </motion.header>
      </div>

      <div
        className="relative mt-4 h-[52vh] min-h-[380px] w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="absolute left-0 top-1/2 flex -translate-y-1/2 gap-7 will-change-transform md:gap-8"
          style={{ x }}
        >
          {duplicated.map((review, i) => (
            <ReviewCard key={`${i}-${review.name}`} {...review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
