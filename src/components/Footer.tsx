import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative bg-maroon-dark text-ivory/70 py-12 px-6 text-center">
      <Heart className="w-6 h-6 text-gold mx-auto mb-4" fill="currentColor" />
      <p className="font-script text-2xl text-gold-light mb-2">
        {siteConfig.bride.name} &amp; {siteConfig.groom.name}
      </p>
      <p className="text-sm">{siteConfig.weddingDateLabel}</p>
      <p className="text-xs mt-6 text-ivory/40">
        Made with love for our wedding day &mdash; thank you for being part of our story.
      </p>
    </footer>
  );
}
