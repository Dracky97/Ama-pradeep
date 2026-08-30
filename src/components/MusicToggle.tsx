"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Music4 } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Floating music control. Starts once the envelope opens; browsers require a user gesture, so opening the invitation counts as one. */
export function MusicToggle({ start }: { start: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!start || !siteConfig.music.enabled) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [start]);

  if (!siteConfig.music.enabled) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={siteConfig.music.src} loop />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-maroon text-gold-light shadow-lg flex items-center justify-center hover:bg-maroon-dark transition-colors"
      >
        {playing ? (
          <Music4 className="w-5 h-5 animate-pulse" />
        ) : (
          <Music className="w-5 h-5" />
        )}
      </button>
    </>
  );
}
