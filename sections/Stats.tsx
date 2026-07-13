"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats, statsEyebrow, statsTitle, type Stat } from "@/data/stats";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Statistics — animated counters that count up once when scrolled into view,
 * separated by thin gold hairlines with a warm glow behind each figure.
 */
export function Stats() {
  return (
    <section id="stats" className="relative px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={statsEyebrow} title={statsTitle} />
        <div className="mt-10 grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <Counter key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    let raf = 0;
    let start: number | null = null;
    const duration = 1600;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setValue(Math.round(eased * stat.value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, stat.value]);

  return (
    <div ref={ref} className="relative flex flex-col items-center text-center">
      <span aria-hidden className="absolute top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-saffron/15 blur-2xl" />
      <span className="relative font-display text-[clamp(2.5rem,5vw,3.8rem)] font-bold text-brown">
        {value}
        <span className="text-saffron">{stat.suffix}</span>
      </span>
      <span className="mt-2 text-xs uppercase tracking-eyebrow text-brown-muted">{stat.label}</span>
    </div>
  );
}
