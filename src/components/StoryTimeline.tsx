"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";

export function StoryTimeline() {
  return (
    <section className="relative bg-cream py-24 px-6">
      <SectionHeading eyebrow="Our Journey" title="Love Story" />

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gold/40 sm:-translate-x-1/2" />

        <div className="flex flex-col gap-12">
          {siteConfig.story.map((item, index) => {
            const alignRight = index % 2 === 1;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: alignRight ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative pl-12 sm:pl-0 sm:w-1/2 ${
                  alignRight ? "sm:ml-auto sm:pl-12 sm:text-left" : "sm:pr-12 sm:text-right"
                }`}
              >
                <span className="absolute left-2.5 sm:left-auto sm:right-auto top-1 w-4 h-4 rounded-full bg-gold border-2 border-ivory shadow sm:static sm:hidden" />
                <span
                  className={`hidden sm:flex absolute top-1 w-4 h-4 rounded-full bg-gold border-2 border-ivory shadow items-center justify-center ${
                    alignRight ? "-left-2" : "-right-2"
                  }`}
                >
                  <Heart className="w-2 h-2 text-maroon-dark" fill="currentColor" />
                </span>

                <p className="font-display text-gold text-xl mb-1">{item.year}</p>
                <h3 className="font-display text-xl text-maroon-dark mb-2">{item.title}</h3>
                <p className="text-ink/70 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
