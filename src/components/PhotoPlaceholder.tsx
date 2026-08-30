import { Camera, Heart } from "lucide-react";

/**
 * Elegant placeholder shown until a real photo is dropped at `src`.
 * Swap in `<Image src={src} .../>` once assets exist under /public/images.
 */
export function PhotoPlaceholder({
  className = "",
  icon = "camera",
  label,
}: {
  className?: string;
  icon?: "camera" | "heart";
  label?: string;
}) {
  const Icon = icon === "heart" ? Heart : Camera;
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush via-cream to-gold-light/40 text-maroon/40 ${className}`}
    >
      <Icon className="w-8 h-8" strokeWidth={1.25} />
      {label && (
        <span className="font-display text-xs tracking-widest uppercase text-maroon/40">
          {label}
        </span>
      )}
    </div>
  );
}
