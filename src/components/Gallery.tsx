"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = siteConfig.gallery;

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));

  return (
    <section className="relative bg-cream py-24 px-6">
      <SectionHeading eyebrow="Cherished Moments" title="Our Gallery" />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {photos.map((photo, index) => (
          <motion.button
            key={photo}
            type="button"
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            className={`relative overflow-hidden rounded-xl group ${
              index % 3 === 0 ? "aspect-[3/4]" : "aspect-square"
            }`}
          >
            <PhotoPlaceholder className="w-full h-full transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-maroon-dark/0 group-hover:bg-maroon-dark/20 transition-colors" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-maroon-dark/95 flex items-center justify-center px-6"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-6 right-6 text-ivory/70 hover:text-ivory"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 text-ivory/70 hover:text-ivory"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-xl aspect-[4/5]"
              onClick={(e) => e.stopPropagation()}
            >
              <PhotoPlaceholder className="w-full h-full rounded-xl" />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 text-ivory/70 hover:text-ivory"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
