"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Central GSAP setup. Import { gsap, ScrollTrigger } from here so plugins are
 * registered exactly once, on the client only.
 */
let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 1.1 });
  registered = true;
}

export { gsap, ScrollTrigger };
