"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { journeyStops, timelineEyebrow, timelineTitle, timelineIntro } from "@/data/timeline";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { VideoBackdrop } from "@/components/ui/VideoBackdrop";

/**
 * Sacred Journey Timeline.
 *
 * Desktop: a pinned, horizontally-scrubbed walk through Braj, each stop backed
 * by its soft-blurred clip.
 *
 * Phones / reduced-motion: a calm vertical stack (no scroll-pinning, no
 * autoplaying video) — each step keeps its clip as a blurred still poster, so
 * it reads the same but scrolls natively and stays smooth on mobile.
 */
export function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktop();

  // `mounted` keeps SSR + first client render identical (horizontal) so desktop
  // never flashes; phones switch to the vertical layout right after mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const useVertical = mounted && (reduced || !isDesktop);

  useLayoutEffect(() => {
    // Only the pinned horizontal walk uses GSAP — never on phones / reduced motion.
    if (!mounted || !isDesktop || reduced) return;
    const ctx = gsap.context(() => {
      const distance = () => (track.current?.scrollWidth ?? 0) - window.innerWidth;

      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }).add(tween);

      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [mounted, isDesktop, reduced]);

  if (useVertical) {
    // Vertical stack — one calm card per step, its clip shown as a blurred still.
    return (
      <section id="timeline" className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-center text-xs uppercase tracking-eyebrow text-gold">{timelineEyebrow}</p>
          <h2 className="mt-2 text-center font-display text-[clamp(1.8rem,8vw,2.6rem)] font-semibold text-brown">
            {timelineTitle}
          </h2>
          <p className="mt-2 text-center font-quote text-base italic text-brown-muted">{timelineIntro}</p>

          <ol className="mt-10 flex flex-col gap-5">
            {journeyStops.map((s, i) => (
              <motion.li
                key={s.id}
                {...(reduced
                  ? {}
                  : {
                      initial: { opacity: 0, y: 46, scale: 0.96 },
                      whileInView: { opacity: 1, y: 0, scale: 1 },
                      viewport: { once: false, margin: "-12% 0px -12% 0px" },
                      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                    })}
                className="relative overflow-hidden rounded-3xl border border-white/40 shadow-soft"
              >
                {s.poster && (
                  <>
                    <Image
                      src={s.poster}
                      alt=""
                      aria-hidden
                      fill
                      sizes="100vw"
                      className="scale-110 object-cover blur-md"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(253,249,226,0.88) 0%, rgba(253,249,226,0.6) 28%, rgba(253,249,226,0.6) 72%, rgba(253,249,226,0.88) 100%)",
                      }}
                    />
                  </>
                )}
                <div className="relative z-10 flex flex-col items-center px-6 py-11 text-center">
                  <span className="font-display text-xs tracking-eyebrow text-gold">
                    STEP {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="my-4 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-white/55 text-3xl shadow-glass backdrop-blur-md"
                    aria-hidden
                  >
                    {s.glyph}
                  </span>
                  <h3 className="font-display text-[clamp(1.7rem,7vw,2.4rem)] font-bold text-brown">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-balance font-quote text-base italic text-brown-muted">
                    {s.caption}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      id="timeline"
      ref={root}
      className="relative flex h-[100svh] flex-col overflow-hidden"
    >
      {/* header sits in normal flow at the top, so it never overlaps the panels */}
      <div className="relative z-20 shrink-0 px-6 pt-24 pb-4 text-center sm:pt-28">
        <p className="text-xs uppercase tracking-eyebrow text-gold">{timelineEyebrow}</p>
        <h2 className="mt-2 font-display text-[clamp(1.8rem,4vw,3.2rem)] font-semibold text-brown">
          {timelineTitle}
        </h2>
        <p className="mt-1 font-quote text-base italic text-brown-muted sm:text-lg">
          {timelineIntro}
        </p>
      </div>

      {/* horizontal track fills the remaining height, below the header */}
      <div className="relative min-h-0 flex-1">
        <div
          ref={track}
          className="flex h-full"
          style={{ width: `${journeyStops.length * 100}vw` }}
        >
          {journeyStops.map((stop, i) => (
            <article
              key={stop.id}
              className="journey-panel relative flex h-full w-screen flex-col items-center justify-center overflow-hidden px-8 pb-16"
            >
              {/* the uploaded clip — gently blurred so it reads as soft ambient
                  texture that melts into the cream, with the text clear on top */}
              {stop.video && (
                <VideoBackdrop
                  src={stop.video}
                  poster={stop.poster}
                  opacity={0.8}
                  wash={0.46}
                  blur={18}
                />
              )}

              <div className="relative z-10 flex flex-col items-center">
                <span className="journey-anim font-display text-sm tracking-eyebrow text-gold">
                  STEP {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="journey-anim my-5 flex h-24 w-24 items-center justify-center rounded-full border border-gold/30 bg-white/40 text-4xl shadow-glass backdrop-blur-md sm:my-6 sm:h-28 sm:w-28 sm:text-5xl"
                  aria-hidden
                >
                  {stop.glyph}
                </span>
                <h3 className="journey-anim font-display text-[clamp(2.2rem,6vw,4.5rem)] font-bold text-brown">
                  {stop.title}
                </h3>
                <p className="journey-anim mt-4 max-w-md text-balance text-center font-quote text-lg italic text-brown-muted sm:text-xl">
                  {stop.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
