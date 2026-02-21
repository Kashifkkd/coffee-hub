"use client";

import { Coffee, MapPin, Clock, Mail } from "lucide-react";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133376817!2d-73.987845923472!3d40.748440974226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1633024800000!5m2!1sen!2sus";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--espresso)] text-[var(--cream)]">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--cream) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        {/* Top: brand + tagline */}
        <div className="border-b border-[var(--cream)]/10 pb-12 md:pb-14">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--cream)] text-[var(--cream)] sm:size-12">
              <Coffee className="size-5 sm:size-6" color="var(--espresso)" />
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Coffee Hub
              </h2>
              <p className="mt-0.5 font-sans text-sm text-[var(--cream)]/70">
                Crafted for the moment
              </p>
            </div>
          </div>
        </div>

        {/* Main: info grid + map */}
        <div className="grid gap-12 pt-12 md:grid-cols-[1fr_1fr] md:gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8 sm:space-y-10">
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--caramel)]/10 text-[var(--caramel)]">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cream)]/60">
                  Address
                </p>
                <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--cream)]">
                  123 Coffee Street, Suite 1<br />
                  Your City, ST 10001
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--caramel)]/10 text-[var(--caramel)]">
                <Clock className="size-5" />
              </span>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cream)]/60">
                  Hours
                </p>
                <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--cream)]">
                  Mon – Fri 8:00 – 22:00<br />
                  Sat – Sun 9:00 – 23:00
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--caramel)]/10 text-[var(--caramel)]">
                <Mail className="size-5" />
              </span>
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cream)]/60">
                  Contact
                </p>
                <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--cream)]">
                  <a
                    href="mailto:hello@coffeehub.com"
                    className="hover:text-[var(--caramel)] hover:underline"
                  >
                    hello@coffeehub.com
                  </a>
                  <br />
                  <a
                    href="tel:+15551234567"
                    className="hover:text-[var(--caramel)] hover:underline"
                  >
                    +1 (555) 123-4567
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--cream)]/10 bg-white shadow-lg shadow-[var(--cream)]/5">
            <p className="sr-only">Map: Get directions to Coffee Hub</p>
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 280 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coffee Hub location"
              className="block w-full"
            />
            <a
              href="https://www.google.com/maps/search/?api=1&query=Coffee+Hub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-t border-[var(--cream)]/10 py-3 font-sans text-xs font-medium text-[var(--espresso)]/70 hover:bg-[var(--cream-warm)] hover:text-[var(--caramel)]"
            >
              <MapPin className="size-3.5" />
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--cream)]/10 pt-6 text-center font-sans text-xs text-[var(--espresso)]/50">
          © {new Date().getFullYear()} Coffee Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
