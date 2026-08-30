import { Flower2 } from "lucide-react";

/** Subtle decorative petals used to soften section backgrounds. Purely visual. */
export function FloatingOrnaments({ variant = "light" }: { variant?: "light" | "dark" }) {
  const color = variant === "dark" ? "text-gold-light/20" : "text-gold/25";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Flower2
        className={`absolute -top-4 left-[8%] w-10 h-10 ${color} animate-float-slow`}
      />
      <Flower2
        className={`absolute top-[30%] right-[6%] w-14 h-14 ${color} animate-float-slow-delayed`}
      />
      <Flower2
        className={`absolute bottom-[8%] left-[15%] w-8 h-8 ${color} animate-float-slow-delayed`}
      />
      <Flower2
        className={`absolute bottom-[20%] right-[20%] w-6 h-6 ${color} animate-float-slow`}
      />
    </div>
  );
}
