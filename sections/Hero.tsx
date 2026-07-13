"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { site } from "@/data/site";
import { MediaBackground } from "@/components/backgrounds/MediaBackground";
import { LightRays } from "@/components/backgrounds/LightRays";
import { Clouds } from "@/components/backgrounds/Clouds";
import { Fog } from "@/components/backgrounds/Fog";
import { TempleSilhouette } from "@/components/backgrounds/TempleSilhouette";
import { Petals } from "@/components/backgrounds/Petals";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Full-screen opening. Layered dawn scene (video-ready), god-rays, drifting
 * clouds, fog, temple skyline and petals. The title letters rise and unblur;
 * on scroll everything drifts up and the scene parts.
 *
 * Swap the SVG scene for real footage by passing `video`/`image` to
 * <MediaBackground> below — no other change needed.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      // fromTo (not from) so the END state is explicit and deterministic —
      // resilient to React StrictMode's dev double-mount and to scroll
      // position on load. Elements always settle at their natural, visible state.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-letter",
        { yPercent: 120, opacity: 0, filter: "blur(12px)" },
        { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.06, duration: 1.3 }
      )
        .fromTo(".hero-sub", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1 }, "-=0.7")
        .fromTo(".hero-desc", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
        .fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, "-=0.7")
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.4");

      // Parallax + graceful exit as the hero scrolls away.
      gsap.to(".hero-content", {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-sky", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-skyline", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  const title = "HIT YATRA";

  return (
    <section
      ref={root}
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      {/* Layered sky (swap for video/image via MediaBackground props) */}
      <div className="hero-sky absolute inset-0">
        <MediaBackground
          overlayClassName="bg-gradient-to-b from-transparent via-transparent to-cream"
          // video="/videos/braj-dawn.mp4"  poster="/images/hero-poster.jpg"
        >
          <div className="absolute inset-0 bg-dawn" />
        </MediaBackground>
      </div>

      <Clouds className="hero-sky opacity-70" opacity={0.6} />
      <LightRays />
      <div className="hero-skyline absolute inset-x-0 bottom-0 h-2/3">
        <TempleSilhouette tone="#D8B26A" opacity={0.55} className="h-full" />
      </div>
      <Fog />
      <Petals count={30} />

      {/* Soft vignette for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_20%,transparent_40%,rgba(58,42,26,0.18)_100%)]" />

      {/* Content */}
      <div className="hero-content relative z-10 flex flex-col items-center px-6 text-center">
        <h1 className="font-display text-[clamp(2.6rem,11vw,9rem)] font-bold leading-none tracking-[0.06em] text-brown">
          <span className="sr-only">{title}</span>
          <span aria-hidden className="flex overflow-hidden">
            {title.split("").map((ch, i) => (
              <span key={i} className="hero-letter inline-block">
                {ch === " " ? "  " : ch}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero-sub mt-6 font-quote text-[clamp(1.3rem,3vw,2.2rem)] italic text-saffron">
          {site.tagline}
        </p>

        <p className="hero-desc mt-5 max-w-md text-balance text-base text-brown-muted sm:text-lg">
          Every step through Braj is a step closer to divine love.
        </p>

        <a
          href="#about"
          className="hero-cta group mt-9 inline-flex items-center gap-3 rounded-full border border-gold/50 bg-white/40 px-8 py-3.5 text-sm font-medium tracking-wide text-brown shadow-glass backdrop-blur-xl transition-all duration-500 ease-divine hover:border-gold hover:bg-white/70 hover:shadow-glow"
        >
          Begin the Journey
          <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-brown-muted">
        <span className="text-[0.65rem] uppercase tracking-eyebrow">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-brown-muted/50 p-1">
          <span className="h-2 w-1 animate-[floatY_1.6s_ease-in-out_infinite] rounded-full bg-saffron" />
        </span>
      </div>
    </section>
  );
}
