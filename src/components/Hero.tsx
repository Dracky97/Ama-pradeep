"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Countdown } from "@/components/Countdown";
import { FloatingOrnaments } from "@/components/FloatingOrnaments";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-maroon-dark via-maroon to-maroon-dark text-ivory px-6 py-24">
      <FloatingOrnaments variant="dark" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        <p className="font-script text-2xl sm:text-3xl text-gold-light mb-4">
          Together with their families
        </p>

        <h1 className="font-display text-5xl sm:text-7xl font-semibold tracking-wide">
          {siteConfig.bride.name}
        </h1>
        <span className="font-script text-3xl sm:text-4xl text-shimmer my-2">and</span>
        <h1 className="font-display text-5xl sm:text-7xl font-semibold tracking-wide">
          {siteConfig.groom.name}
        </h1>

        <div className="gold-divider w-32 my-8" />

        <p className="tracking-[0.3em] uppercase text-sm sm:text-base text-ivory/80">
          request the pleasure of your company
        </p>
        <p className="font-display text-2xl sm:text-3xl mt-3 text-gold-light">
          {siteConfig.weddingDateLabel}
        </p>

        <div className="mt-12 w-full">
          <Countdown />
        </div>

        <p className="font-script text-xl text-gold mt-10">{siteConfig.coupleHashtag}</p>
      </motion.div>

      <motion.div
        className="absolute bottom-8 z-10 text-ivory/50 text-xs tracking-[0.3em] uppercase"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll down
      </motion.div>
    </section>
  );
}
