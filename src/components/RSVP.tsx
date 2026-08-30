"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";

type Status = "idle" | "submitting" | "success" | "error";

export function RSVP() {
  const [status, setStatus] = useState<Status>("idle");
  const [attending, setAttending] = useState<"yes" | "no">("yes");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!siteConfig.rsvp.submitUrl) {
      // No backend configured — this is a demo-only success state.
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(siteConfig.rsvp.submitUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative bg-maroon-dark py-24 px-6 text-ivory">
      <SectionHeading
        light
        eyebrow="Kindly Respond"
        title="RSVP"
        subtitle="Please let us know if you'll be joining us by filling out the form below."
      />

      <div className="max-w-lg mx-auto">
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center gap-3 bg-ivory/5 border border-gold/30 rounded-xl py-10 px-6"
          >
            <CheckCircle2 className="w-10 h-10 text-gold" />
            <p className="font-display text-2xl">Thank you!</p>
            <p className="text-ivory/70">
              Your response has been recorded. We look forward to celebrating with you.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-sm tracking-wide text-ivory/70 mb-1">
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-md bg-ivory/10 border border-gold/30 px-4 py-2.5 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm tracking-wide text-ivory/70 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                className="w-full rounded-md bg-ivory/10 border border-gold/30 px-4 py-2.5 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <span className="block text-sm tracking-wide text-ivory/70 mb-2">
                Will you be attending?
              </span>
              <div className="flex gap-3">
                {(["yes", "no"] as const).map((value) => (
                  <label
                    key={value}
                    className={`flex-1 text-center rounded-md border px-4 py-2.5 cursor-pointer transition-colors ${
                      attending === value
                        ? "bg-gold text-maroon-dark border-gold font-semibold"
                        : "border-gold/30 text-ivory/80"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={value}
                      checked={attending === value}
                      onChange={() => setAttending(value)}
                      className="sr-only"
                    />
                    {value === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                  </label>
                ))}
              </div>
            </div>

            {attending === "yes" && (
              <div>
                <label htmlFor="guests" className="block text-sm tracking-wide text-ivory/70 mb-1">
                  Number of guests
                </label>
                <input
                  id="guests"
                  type="number"
                  name="guests"
                  min={1}
                  defaultValue={1}
                  className="w-full rounded-md bg-ivory/10 border border-gold/30 px-4 py-2.5 text-ivory focus:outline-none focus:border-gold"
                />
              </div>
            )}

            <div>
              <label htmlFor="message" className="block text-sm tracking-wide text-ivory/70 mb-1">
                Message for the couple (optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="w-full rounded-md bg-ivory/10 border border-gold/30 px-4 py-2.5 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold resize-none"
                placeholder="Send your love and wishes..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-gold text-maroon-dark font-semibold tracking-wide py-3 hover:bg-gold-light transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {status === "submitting" ? "Sending..." : "Send RSVP"}
            </button>

            {status === "error" && (
              <p className="text-sm text-red-300 text-center">
                Something went wrong. Please try again or reach us directly below.
              </p>
            )}
          </form>
        )}

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-ivory/70 text-sm">
          <a
            href={`tel:${siteConfig.rsvp.contactPhone}`}
            className="flex items-center gap-2 hover:text-gold-light transition-colors"
          >
            <Phone className="w-4 h-4" /> {siteConfig.rsvp.contactPhone}
          </a>
          <a
            href={`mailto:${siteConfig.rsvp.contactEmail}`}
            className="flex items-center gap-2 hover:text-gold-light transition-colors"
          >
            <Mail className="w-4 h-4" /> {siteConfig.rsvp.contactEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
