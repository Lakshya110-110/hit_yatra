"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/animations/variants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type El = "div" | "section" | "span" | "li" | "p" | "h2" | "h3" | "figure";

interface RevealProps {
  children: React.ReactNode;
  variants?: Variants;
  as?: El;
  className?: string;
  delay?: number;
  once?: boolean;
}

/**
 * The universal reveal wrapper. Fades/slides content into view on scroll using
 * a shared motion vocabulary, and becomes a plain container when the user
 * prefers reduced motion.
 */
export function Reveal({
  children,
  variants = fadeUp,
  as = "div",
  className,
  delay = 0,
  once = false,
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduced) {
    const Tag = as as El;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ ...VIEWPORT, once }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
