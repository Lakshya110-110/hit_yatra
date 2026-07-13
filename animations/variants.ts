import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion motion vocabulary — slow, eased, reverent, and inspired
 * by the hero's rise-and-unblur. Every variant fades + drifts + softly unblurs
 * so text feels alive as it enters, and (because reveals are bidirectional now)
 * gently blurs away as it leaves — both scrolling down AND up.
 */
const EASE = [0.16, 1, 0.3, 1] as const;
const BLUR = "blur(8px)";
const CLEAR = "blur(0px)";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 52, filter: BLUR },
  show: {
    opacity: 1,
    y: 0,
    filter: CLEAR,
    transition: { duration: 1.1, ease: EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0, filter: BLUR },
  show: { opacity: 1, filter: CLEAR, transition: { duration: 1.3, ease: EASE } },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08, filter: BLUR },
  show: {
    opacity: 1,
    scale: 1,
    filter: CLEAR,
    transition: { duration: 1.4, ease: EASE },
  },
};

export const fromLeft: Variants = {
  hidden: { opacity: 0, x: -64, filter: BLUR },
  show: {
    opacity: 1,
    x: 0,
    filter: CLEAR,
    transition: { duration: 1.1, ease: EASE },
  },
};

export const fromRight: Variants = {
  hidden: { opacity: 0, x: 64, filter: BLUR },
  show: {
    opacity: 1,
    x: 0,
    filter: CLEAR,
    transition: { duration: 1.1, ease: EASE },
  },
};

/** Container that staggers its children into view. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/** Mask/clip reveal — content wipes up from behind a line. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.2, ease: EASE } },
};

/**
 * Bidirectional viewport: `once: false` means elements animate IN as they enter
 * and OUT as they leave, in BOTH scroll directions — no longer a one-shot. The
 * negative margin keeps the trigger comfortably inside the viewport so text is
 * fully legible through the middle of its travel and only softens at the edges.
 */
export const VIEWPORT = { once: false, margin: "-18% 0px -18% 0px" } as const;
export const EASE_DIVINE = EASE;
