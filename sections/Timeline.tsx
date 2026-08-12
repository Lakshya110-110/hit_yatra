"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { journeyStops, timelineEyebrow, timelineTitle, timelineIntro } from "@/data/timeline";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { VideoBackdrop } from "@/components/ui/VideoBackdrop";

/**
 * Sacred Journey Timeline — a pinned, horizontally-scrubbed walk through Braj.
 * Each stop occupies the viewport; scrolling advances a progress dot along the
 * path and deepens the sky from dawn to dusk (via each stop's `warmth`).
 *
 * Reduced-motion users get a calm vertical timeline instead of the pinned track.
 */
export function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;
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

      // Recalculate positions after layout settles / smooth-scroll goes live so
      // the pin start/end line up correctly (the home intro can shift layout
      // before this section is reached).
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    // Static, elegant vertical fallback
    return (
      <section id="timeline" className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-eyebrow text-gold">{timelineEyebrow}</p>
          <h2 className="mt-3 font-display text-4xl text-brown">{timelineTitle}</h2>
          <p className="mt-2 font-quote text-xl italic text-brown-muted">{timelineIntro}</p>
          <ol className="mt-10 space-y-8 border-l border-gold/30 pl-8">
            {journeyStops.map((s) => (
              <li key={s.id}>
                <h3 className="font-display text-2xl text-brown">
                  <span className="mr-2">{s.glyph}</span>
                  {s.title}
                </h3>
                <p className="mt-1 text-brown-muted">{s.caption}</p>
              </li>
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
