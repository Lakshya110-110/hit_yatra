"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { fadeUp } from "@/animations/variants";
import { aboutEyebrow, aboutTitle, aboutBlocks, aboutQuote } from "@/data/about";

/**
 * About — the story told in evenly-centred blocks, anchored by a symmetric
 * pull-quote framed with gold rules above and below. A faint devotional
 * watermark parallaxes behind.
 */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-16 sm:py-24">
      {/* faint devotional watermark — gold, softly faded and set behind the
          text for a layered, 3D feel (opacity utility is reliable here, unlike
          the color/alpha modifier which fails on our hex CSS variable) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-4%] top-1/3 z-0 select-none font-display text-[clamp(13rem,30vw,26rem)] leading-none text-gold opacity-[0.1] blur-[1px]"
      >
        ॐ
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <SectionHeading eyebrow={aboutEyebrow} title={aboutTitle} />

        {/* evenly centred, aligned blocks */}
        <div className="mt-10 flex flex-col items-center gap-8 text-center">
          {aboutBlocks.map((block) => (
            <Reveal key={block.id} variants={fadeUp} className="max-w-2xl">
              <p className="font-quote text-[clamp(1.35rem,2.4vw,1.8rem)] leading-relaxed text-brown">
                {block.text}
              </p>
            </Reveal>
          ))}
        </div>

        {/* symmetric pull-quote — framed evenly, with opening and closing marks */}
        <motion.figure
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-18%" }}
          className="mx-auto mt-14 flex max-w-2xl flex-col items-center text-center"
        >
          <span aria-hidden className="h-px w-16 bg-gold/60" />
          <blockquote className="mt-7 font-quote text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-snug text-saffron">
            <span aria-hidden className="text-gold/60">&ldquo;</span>
            {aboutQuote}
            <span aria-hidden className="text-gold/60">&rdquo;</span>
          </blockquote>
          <span aria-hidden className="mt-7 h-px w-16 bg-gold/60" />
        </motion.figure>
      </div>
    </section>
  );
}
