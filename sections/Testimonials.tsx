"use client";

import { FaQuoteLeft } from "react-icons/fa6";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials, testimonialsEyebrow, testimonialsTitle, type Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/cn";

/**
 * Testimonials — two rows of floating glass cards drifting in opposite
 * directions on a seamless CSS marquee, pausing on hover. Duplicated content
 * makes the loop continuous; respects reduced motion via `motion-reduce`.
 */
export function Testimonials() {
  const mid = Math.ceil(testimonials.length / 2);
  const rowA = testimonials.slice(0, mid);
  const rowB = testimonials.slice(mid);

  return (
    <section id="testimonials" className="relative overflow-hidden py-16 sm:py-24">
      <div className="px-6">
        <SectionHeading eyebrow={testimonialsEyebrow} title={testimonialsTitle} />
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <Marquee items={rowA} direction="left" />
        <Marquee items={rowB} direction="right" />
      </div>
    </section>
  );
}

function Marquee({ items, direction }: { items: Testimonial[]; direction: "left" | "right" }) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={cn(
          "flex shrink-0 gap-6 pr-6 group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          direction === "left" ? "animate-[marquee-left_38s_linear_infinite]" : "animate-[marquee-right_38s_linear_infinite]"
        )}
      >
        {doubled.map((t, i) => (
          <GlassCard key={`${t.id}-${i}`} className="flex w-[320px] shrink-0 flex-col justify-between sm:w-[400px]">
            <FaQuoteLeft className="text-2xl text-gold/50" />
            <p className="mt-4 font-quote text-lg italic leading-relaxed text-brown">{t.quote}</p>
            <footer className="mt-5 border-t border-gold/20 pt-4">
              <p className="font-display text-base font-semibold text-brown">{t.name}</p>
              <p className="text-sm text-brown-muted">{t.place}</p>
            </footer>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
