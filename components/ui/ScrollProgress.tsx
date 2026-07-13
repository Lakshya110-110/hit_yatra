"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A thin gold "mala thread" down the left edge that fills as you descend —
 * a quiet, ambient progress indicator rather than a loud top bar.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-40 h-screen w-[2px] origin-top bg-gradient-to-b from-gold via-saffron to-gold"
      style={{ scaleY }}
    />
  );
}
