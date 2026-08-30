"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

interface Wish {
  name: string;
  message: string;
}

const SEED_WISHES: Wish[] = [
  { name: "Aunt Priya", message: "Wishing you a lifetime of love and laughter!" },
  { name: "Rohan & Meera", message: "So happy for you both. Can't wait to celebrate!" },
  { name: "The Sharma Family", message: "May your journey together be blessed always." },
];

const STORAGE_KEY = "wedding-wishes";

export function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(SEED_WISHES);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) setWishes([...SEED_WISHES, ...(JSON.parse(stored) as Wish[])]);
      } catch {
        // ignore malformed/blocked storage
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !message) return;

    const wish = { name, message };
    setWishes((prev) => [...prev, wish]);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const existing: Wish[] = stored ? JSON.parse(stored) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, wish]));
    } catch {
      // ignore
    }
    form.reset();
  };

  return (
    <section className="relative bg-ivory py-24 px-6">
      <SectionHeading
        eyebrow="Guest Wishes"
        title="Words of Love"
        subtitle="Leave a message for the happy couple."
      />

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3 mb-12"
      >
        <input
          name="name"
          required
          placeholder="Your name"
          className="sm:w-40 rounded-md border border-gold/30 bg-cream px-4 py-2.5 focus:outline-none focus:border-gold"
        />
        <input
          name="message"
          required
          placeholder="Write a short wish..."
          className="flex-1 rounded-md border border-gold/30 bg-cream px-4 py-2.5 focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          className="rounded-md bg-maroon text-gold-light font-medium px-5 py-2.5 hover:bg-maroon-dark transition-colors"
        >
          Send
        </button>
      </form>

      <div
        suppressHydrationWarning
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
      >
        {hydrated &&
          wishes.map((wish, index) => (
            <motion.div
              key={`${wish.name}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
              className="bg-cream rounded-xl border border-gold/20 p-5"
            >
              <Heart className="w-4 h-4 text-gold mb-2" fill="currentColor" />
              <p className="text-ink/80 leading-relaxed mb-3">&ldquo;{wish.message}&rdquo;</p>
              <p className="font-display text-sm text-maroon-dark">— {wish.name}</p>
            </motion.div>
          ))}
      </div>
    </section>
  );
}
