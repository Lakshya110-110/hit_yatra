"use client";

import { useEffect, useRef, useState } from "react";
import { HiMiniSpeakerWave, HiMiniSpeakerXMark } from "react-icons/hi2";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Floating divine-music control. Never autoplays with sound — playback starts
 * only on the user's tap, per accessibility and browser policy. The audio file
 * is swappable via data/site.ts (site.audio.src).
 */
export function MusicButton() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Probe whether the audio file exists so we can show a graceful label.
    fetch(site.audio.src, { method: "HEAD" })
      .then((r) => setReady(r.ok))
      .catch(() => setReady(false));
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          // gentle fade-in
          let v = 0;
          const id = setInterval(() => {
            v = Math.min(0.6, v + 0.04);
            audio.volume = v;
            if (v >= 0.6) clearInterval(id);
          }, 60);
        })
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={site.audio.src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause divine music" : "Play divine music"}
        className={cn(
          "group fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-full border border-gold/40 bg-white/50 px-4 py-2.5 text-sm font-medium text-brown shadow-glass backdrop-blur-xl transition-all duration-500 ease-divine hover:border-gold hover:bg-white/70",
          playing && "shadow-glow"
        )}
      >
        <span className="relative flex h-5 w-5 items-center justify-center text-saffron">
          {playing ? <HiMiniSpeakerWave size={18} /> : <HiMiniSpeakerXMark size={18} />}
          {playing && (
            <span className="absolute inset-0 animate-ping rounded-full bg-saffron/30" />
          )}
        </span>
        <span className="hidden sm:inline">
          {playing ? "Playing" : "🎵 Divine Music"}
        </span>
        {!ready && (
          <span className="sr-only">Add an audio file at {site.audio.src} to enable.</span>
        )}
      </button>
    </>
  );
}
