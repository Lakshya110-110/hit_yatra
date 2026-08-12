"use client";

import { useEffect, useRef, useState } from "react";
import { HiMiniSpeakerWave, HiMiniSpeakerXMark } from "react-icons/hi2";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

const VOLUME = 0.6;

/**
 * Floating divine-music control.
 *
 * The label/icon mirror the audio element's REAL state via its `play`/`pause`
 * events, so the button, the OS media keys, and autoplay all stay in sync. The
 * button toggles playback directly and instantly — no fades, no timers to race.
 *
 * Playback begins as early as the browser allows: a real autoplay is attempted
 * on load, and if that's blocked, the music starts on the first tap / click /
 * key elsewhere on the page (the button handles its own clicks).
 */
export function MusicButton() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  // Keep the UI in lock-step with actual playback (button, media keys, autoplay).
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  // Probe the file, then start as early as the browser allows.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    fetch(site.audio.src, { method: "HEAD" })
      .then((r) => setReady(r.ok))
      .catch(() => setReady(false));

    audio.volume = VOLUME;

    let armed = true;
    const events: (keyof WindowEventMap)[] = ["pointerdown", "touchstart", "keydown"];

    const disarm = () => {
      if (!armed) return;
      armed = false;
      events.forEach((ev) => window.removeEventListener(ev, onFirstInteraction));
    };

    const onFirstInteraction = (e: Event) => {
      // The button handles its own clicks — don't double-trigger from here.
      if (buttonRef.current && e.target instanceof Node && buttonRef.current.contains(e.target)) return;
      disarm();
      audio.play().catch(() => {});
    };

    // Any successful playback disarms the fallback, so a later pause is final.
    audio.addEventListener("play", disarm);

    audio
      .play()
      .then(disarm)
      .catch(() => {
        events.forEach((ev) => window.addEventListener(ev, onFirstInteraction, { passive: true }));
      });

    return () => {
      disarm();
      audio.removeEventListener("play", disarm);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = VOLUME;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={site.audio.src} loop preload="auto" />
      <button
        ref={buttonRef}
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
