"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface VideoBackdropProps {
  src: string;
  poster?: string;
  /** Video opacity before the cream wash (0..1). Default 0.5. */
  opacity?: number;
  /** Blur radius in px. Default 46. */
  blur?: number;
  /** Cream wash alpha laid over the clip for text legibility (0..1). Default 0.68. */
  wash?: number;
  className?: string;
}

const CREAM = "253,249,226"; // --cream #fdf9e2

// Feather every edge so the clip melts into the cream page and into the
// neighbouring panels — a soft field, never a hard-edged rectangular block.
const MASK =
  "radial-gradient(140% 128% at 50% 50%, #000 55%, rgba(0,0,0,0.55) 76%, transparent 96%)";

/**
 * A softly-blurred, edge-feathered video that sits behind a section's content
 * as ambient texture. Only plays while on screen (IntersectionObserver), stays
 * muted + looping, and is skipped for reduced-motion visitors (poster only).
 *
 * The host element must be `position: relative` and the real content should sit
 * in a `relative z-10` wrapper so it renders above this layer.
 */
export function VideoBackdrop({
  src,
  poster,
  opacity = 0.5,
  blur = 46,
  wash = 0.68,
  className,
}: VideoBackdropProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.12 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!reduced}
        preload="metadata"
        className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 scale-125 object-cover"
        style={{
          filter: `blur(${blur}px)`,
          opacity,
          WebkitMaskImage: MASK,
          maskImage: MASK,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          // Horizontal fade dissolves the clip into cream at the left/right
          // edges so neighbouring panels meet on cream — the switch is invisible.
          // Vertical fade blends into the header above and the page below.
          background: [
            `linear-gradient(90deg, rgba(${CREAM},0.96) 0%, rgba(${CREAM},0) 14%, rgba(${CREAM},0) 86%, rgba(${CREAM},0.96) 100%)`,
            `linear-gradient(180deg, rgba(${CREAM},0.9) 0%, rgba(${CREAM},${wash}) 20%, rgba(${CREAM},${wash}) 80%, rgba(${CREAM},0.9) 100%)`,
          ].join(","),
        }}
      />
    </div>
  );
}
