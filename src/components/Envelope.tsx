"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";

type Stage = "idle" | "seal" | "flap" | "letter" | "playing" | "done";

/**
 * Envelope-opening intro scene.
 *
 * Two ways to render it:
 *  - Default: a CSS/Framer Motion envelope (wax seal breaks, flap opens,
 *    invitation card slides out) — no assets required.
 *  - Video: set `siteConfig.envelope.video.enabled = true` and drop a file at
 *    `public/videos/envelope-opening.mp4`. The video plays on tap and calls
 *    `onOpen` when it ends.
 */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<Stage>("idle");
  const videoRef = useRef<HTMLVideoElement>(null);
  const { enabled: useVideo, src: videoSrc, poster } = siteConfig.envelope.video;

  const handleOpen = () => {
    if (stage !== "idle") return;
    if (useVideo) {
      setStage("playing");
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {
          // Autoplay with sound can be blocked; fall back to letting the
          // user's tap (already a gesture) retry muted.
          video.muted = true;
          video.play();
        });
      }
      return;
    }
    setStage("seal");
  };

  return (
    <AnimatePresence>
      {stage !== "done" ? (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-maroon-dark via-maroon to-maroon-dark overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.1 } }}
        >
          {useVideo ? (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              src={videoSrc}
              poster={poster}
              playsInline
              onEnded={() => {
                setStage("done");
                onOpen();
              }}
            />
          ) : null}

          {useVideo && stage === "idle" ? (
            <button
              type="button"
              onClick={handleOpen}
              className="relative z-10 flex flex-col items-center gap-4 group"
              aria-label="Open invitation"
            >
              <span className="w-20 h-20 rounded-full border border-gold/60 flex items-center justify-center bg-maroon-dark/60 backdrop-blur-sm group-active:scale-95 transition-transform">
                <Heart className="w-8 h-8 text-gold" strokeWidth={1.5} />
              </span>
              <span className="font-display tracking-[0.3em] text-gold text-sm uppercase">
                Tap to Open
              </span>
            </button>
          ) : null}

          {!useVideo && (
            <div className="relative z-10 flex flex-col items-center gap-10 px-6">
              <div className="text-center">
                <p className="font-script text-2xl sm:text-3xl text-gold-light mb-1">
                  You are invited to the wedding of
                </p>
                <h1 className="font-display text-4xl sm:text-6xl text-ivory font-semibold tracking-wide">
                  {siteConfig.bride.name}
                  <span className="text-gold mx-3">&amp;</span>
                  {siteConfig.groom.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={handleOpen}
                disabled={stage !== "idle"}
                aria-label="Open invitation"
                className="relative w-64 h-44 sm:w-80 sm:h-52 focus:outline-none"
                style={{ perspective: 1200 }}
              >
                {/* Envelope body */}
                <div className="absolute inset-0 rounded-md bg-gradient-to-b from-cream to-gold-light shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]">
                  <div className="absolute inset-0 rounded-md border border-gold/40" />
                </div>

                {/* Letter, slides up from inside once the flap opens */}
                <motion.div
                  className="absolute left-1/2 bottom-3 -translate-x-1/2 w-[85%] h-[80%] rounded-sm bg-ivory shadow-lg border border-gold/30 flex flex-col items-center justify-center px-4"
                  initial={{ y: 10, opacity: 0 }}
                  animate={
                    stage === "flap" || stage === "letter"
                      ? {
                          y: stage === "letter" ? -260 : -18,
                          opacity: 1,
                          scale: stage === "letter" ? 1.15 : 1,
                        }
                      : { y: 10, opacity: 0 }
                  }
                  transition={{ duration: stage === "letter" ? 0.9 : 0.6, ease: "easeInOut" }}
                  onAnimationComplete={() => {
                    if (stage === "flap") setStage("letter");
                    else if (stage === "letter") {
                      setStage("done");
                      onOpen();
                    }
                  }}
                >
                  <Heart className="w-6 h-6 text-maroon mb-2" strokeWidth={1.5} />
                  <p className="font-script text-xl text-maroon-dark text-center">
                    {siteConfig.bride.name} &amp; {siteConfig.groom.name}
                  </p>
                  <p className="text-xs tracking-widest uppercase text-ink/50 mt-1">
                    {siteConfig.weddingDateLabel}
                  </p>
                </motion.div>

                {/* Bottom triangle flap (static, behind letter) */}
                <div
                  className="absolute left-0 right-0 bottom-0 h-1/2 bg-gradient-to-b from-gold-light to-gold/70"
                  style={{ clipPath: "polygon(0 100%, 50% 40%, 100% 100%)" }}
                />

                {/* Top flap, opens on click */}
                <motion.div
                  className="absolute left-0 right-0 top-0 h-1/2 origin-top bg-gradient-to-t from-gold-light to-gold"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 85%)",
                    transformStyle: "preserve-3d",
                  }}
                  animate={
                    stage === "idle"
                      ? { rotateX: 0 }
                      : { rotateX: -178 }
                  }
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  onAnimationComplete={() => {
                    if (stage === "seal") setStage("flap");
                  }}
                />

                {/* Wax seal */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-maroon shadow-md flex items-center justify-center border-2 border-maroon-dark z-10"
                  animate={
                    stage === "idle"
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0, rotate: 45 }
                  }
                  transition={{ duration: 0.4, ease: "easeIn" }}
                >
                  <Heart className="w-5 h-5 text-gold-light" strokeWidth={1.5} fill="currentColor" />
                </motion.div>
              </button>

              {stage === "idle" && (
                <motion.p
                  className="font-display text-xs sm:text-sm tracking-[0.35em] uppercase text-gold-light"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Tap the seal to open
                </motion.p>
              )}
            </div>
          )}

          {stage !== "idle" && (
            <button
              type="button"
              onClick={() => {
                videoRef.current?.pause();
                setStage("done");
                onOpen();
              }}
              className="absolute bottom-6 right-6 z-20 text-xs tracking-widest uppercase text-ivory/60 hover:text-ivory transition-colors"
            >
              Skip intro
            </button>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
