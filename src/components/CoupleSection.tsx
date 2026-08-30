"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";

function PersonCard({
  name,
  parents,
  photoLabel,
  delay,
}: {
  name: string;
  parents: string;
  photoLabel: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className="flex flex-col items-center text-center"
    >
      <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-br from-gold via-gold-light to-gold shadow-lg">
        <PhotoPlaceholder
          className="w-full h-full rounded-full"
          icon="heart"
          label={photoLabel}
        />
      </div>
      <h3 className="font-display text-2xl sm:text-3xl text-maroon-dark mt-6">{name}</h3>
      <p className="text-ink/60 mt-2 max-w-xs">{parents}</p>
    </motion.div>
  );
}

export function CoupleSection() {
  return (
    <section className="relative bg-ivory py-24 px-6">
      <SectionHeading eyebrow="The Happy Couple" title="Bride & Groom" />

      <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-24 max-w-4xl mx-auto">
        <PersonCard
          name={siteConfig.bride.fullName}
          parents={siteConfig.bride.parents}
          photoLabel="Bride"
          delay={0}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Heart className="w-10 h-10 text-gold" fill="currentColor" />
        </motion.div>

        <PersonCard
          name={siteConfig.groom.fullName}
          parents={siteConfig.groom.parents}
          photoLabel="Groom"
          delay={0.2}
        />
      </div>
    </section>
  );
}
