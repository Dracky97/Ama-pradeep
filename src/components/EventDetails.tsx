"use client";

import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";

export function EventDetails() {
  return (
    <section className="relative bg-ivory py-24 px-6">
      <SectionHeading
        eyebrow="Save the Date"
        title="Event Details"
        subtitle="We can't wait to celebrate with you. Here's everything you need to know."
      />

      <div className="grid gap-8 sm:grid-cols-3 max-w-5xl mx-auto">
        {siteConfig.events.map((event, index) => (
          <motion.div
            key={event.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            className="flex flex-col items-center text-center bg-cream rounded-2xl border border-gold/20 shadow-sm px-6 py-10"
          >
            <div className="w-14 h-14 rounded-full bg-maroon flex items-center justify-center mb-5">
              <CalendarDays className="w-6 h-6 text-gold-light" />
            </div>
            <h3 className="font-display text-2xl text-maroon-dark mb-4">{event.name}</h3>

            <p className="flex items-center gap-2 text-ink/70 mb-2">
              <CalendarDays className="w-4 h-4 text-gold" /> {event.date}
            </p>
            <p className="flex items-center gap-2 text-ink/70 mb-4">
              <Clock className="w-4 h-4 text-gold" /> {event.time}
            </p>

            <a
              href={event.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-maroon-dark font-medium hover:text-gold transition-colors"
            >
              <MapPin className="w-4 h-4" /> {event.venue}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
