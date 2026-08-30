"use client";

import { useCountdown } from "@/lib/useCountdown";
import { siteConfig } from "@/config/site";

const units: { key: "days" | "hours" | "minutes" | "seconds"; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export function Countdown() {
  const timeLeft = useCountdown(siteConfig.weddingDateISO);

  if (timeLeft.isPast) {
    return (
      <p className="font-script text-2xl text-gold-light text-center">
        We are married!
      </p>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-6">
      {units.map((unit) => (
        <div
          key={unit.key}
          className="flex flex-col items-center justify-center w-16 h-16 sm:w-24 sm:h-24 rounded-lg border border-gold/40 bg-ivory/5 backdrop-blur-sm"
        >
          <span className="font-display text-xl sm:text-3xl text-gold-light tabular-nums">
            {String(timeLeft[unit.key]).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs tracking-widest uppercase text-ivory/60 mt-1">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
