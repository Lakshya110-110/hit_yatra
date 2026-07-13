"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { fadeUp, stagger, VIEWPORT } from "@/animations/variants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  className?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
}

/**
 * Reusable eyebrow + display title with a gold hairline accent.
 * Used at the top of nearly every section for a consistent cadence.
 */
export function SectionHeading({
  eyebrow,
  title,
  className,
  align = "center",
  tone = "dark",
}: SectionHeadingProps) {
  const reduced = usePrefersReducedMotion();

  const content = (
    <>
      {eyebrow && (
        <motion.p
          variants={reduced ? undefined : fadeUp}
          className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-eyebrow text-gold"
        >
          <span className="h-px w-8 bg-gold/60" aria-hidden />
          {eyebrow}
          {align === "center" && <span className="h-px w-8 bg-gold/60" aria-hidden />}
        </motion.p>
      )}
      <motion.h2
        variants={reduced ? undefined : fadeUp}
        className={cn(
          "font-display text-balance text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-tight",
          tone === "light" ? "text-offwhite" : "text-brown"
        )}
      >
        {title}
      </motion.h2>
    </>
  );

  return (
    <motion.div
      variants={reduced ? undefined : stagger}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={VIEWPORT}
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {content}
    </motion.div>
  );
}
