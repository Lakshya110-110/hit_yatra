"use client";

import { useCallback, useEffect } from "react";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

/**
 * The home page's opening gateway. The real Braj footage (sunlight through the
 * groves) sits over the Krishna Janmabhoomi temple and expands to fill the
 * screen as the visitor scrolls — "entering" Braj before the pilgrimage begins.
 *
 * While the media expands, this component owns the scroll. It dispatches
 * `braj:intro-expanded` / `braj:intro-collapsed` so SmoothScrollProvider knows
 * exactly when to hand scrolling over to (or reclaim it from) Lenis.
 */
export function IntroExperience() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleExpandedChange = useCallback((expanded: boolean) => {
    window.dispatchEvent(
      new Event(expanded ? "braj:intro-expanded" : "braj:intro-collapsed")
    );
  }, []);

  return (
    <div id="top">
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="/videos/hit-yatra-braj.mp4"
      posterSrc="/images/hit-yatra-poster.jpg"
      bgImageSrc="/images/hit-yatra-temple.webp"
      title="Hit Yatra"
      date="The Experience of Braj"
      scrollToExpand="Scroll to enter Braj"
      textBlend
      onExpandedChange={handleExpandedChange}
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-quote text-2xl italic leading-relaxed text-brown-muted">
          राधे राधे — welcome to the land of Braj.
        </p>
        <p className="mt-4 text-brown-muted">
          Every step from here is a step closer to divine love. Continue
          scrolling to begin the pilgrimage.
        </p>
        <span
          aria-hidden
          className="mx-auto mt-8 block h-10 w-[1px] bg-gradient-to-b from-saffron to-transparent"
        />
      </div>
    </ScrollExpandMedia>
    </div>
  );
}

export default IntroExperience;
