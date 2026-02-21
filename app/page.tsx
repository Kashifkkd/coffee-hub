"use client";

import { LenisProvider } from "@/lib/lenis-provider";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { AtmosphereLayer } from "@/components/motion/AtmosphereLayer";
import { Hero } from "@/components/sections/Hero";
import { CraftSection } from "@/components/sections/CraftSection";
import { OriginSection } from "@/components/sections/OriginSection";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { SignatureExperience } from "@/components/sections/SignatureExperience";
import { Gallery } from "@/components/sections/Gallery";
import { CoffeeQuoteSection } from "@/components/sections/CoffeeQuoteSection";
import { Reviews } from "@/components/sections/Reviews";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <LenisProvider>
      <CustomCursor />
      <AtmosphereLayer />
      <Navbar />
      <main className="relative">
        <Hero />
        <CraftSection />
        <OriginSection />
        <FeaturedMenu />
        <SignatureExperience />
        <Gallery />
        <CoffeeQuoteSection />
        <Reviews />
        <Footer />
      </main>
    </LenisProvider>
  );
}
