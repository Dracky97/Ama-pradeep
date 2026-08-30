"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="text-center max-w-2xl mx-auto mb-12"
    >
      {eyebrow && (
        <p
          className={`font-script text-3xl mb-1 ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-semibold tracking-wide ${
          light ? "text-ivory" : "text-maroon-dark"
        }`}
      >
        {title}
      </h2>
      <div className="gold-divider w-24 mx-auto my-4" />
      {subtitle && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-ivory/80" : "text-ink/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
