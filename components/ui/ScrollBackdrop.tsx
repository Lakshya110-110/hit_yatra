"use client";

import { useScroll, useTransform, motion } from "framer-motion";

/**
 * The living sky behind the whole site. A fixed layer whose warmth shifts with
 * scroll progress — pale dawn at the top, golden midday through the journey,
 * deep saffron dusk by the finale. This is what makes the page feel like one
 * continuous passage of light rather than stacked sections.
 */
export function ScrollBackdrop() {
  const { scrollYProgress } = useScroll();

  const background = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      "linear-gradient(180deg, #FBF3E2 0%, #FAF6EF 100%)",
      "linear-gradient(180deg, #FAF6EF 0%, #F7EEDD 100%)",
      "linear-gradient(180deg, #F7EEDD 0%, #F3E6CE 100%)",
      "linear-gradient(180deg, #F3E6CE 0%, #EFD9B6 100%)",
      "linear-gradient(180deg, #E9C79A 0%, #D9A66A 100%)",
    ]
  );

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 -z-10"
      style={{ background }}
    />
  );
}
