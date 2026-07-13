"use client";

import { useEffect, useState } from "react";

/**
 * Respect the user's OS-level "reduce motion" setting.
 * Every animation in the site checks this and degrades gracefully to a
 * calm, static (but still elegant) experience.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
