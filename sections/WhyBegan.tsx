"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fromLeft, fromRight, VIEWPORT } from "@/animations/variants";
import { whyEyebrow, whyTitle, whyItems } from "@/data/whyBegan";

/**
 * Why Hit Yatra Began — a vertical timeline whose central gold thread draws
 * itself as you scroll. Each node (Mission, Vision, Objectives, Organisers)
 * animates in independently from alternating sides.
 */
export function WhyBegan() {
  return (
    <section id="why" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={whyEyebrow} title={whyTitle} />

        <div className="relative mt-12">
          {/* central drawing thread */}
          <span aria-hidden className="absolute left-4 top-0 h-full w-px bg-gold/20 md:left-1/2 md:-translate-x-1/2">
            <motion.span
              className="absolute left-0 top-0 block w-full origin-top bg-gradient-to-b from-saffron to-gold"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: "100%" }}
            />
          </span>

          <ul className="flex flex-col gap-12">
            {whyItems.map((item, i) => {
              const left = i % 2 === 0;
              const Icon = item.icon;
              return (
                <li key={item.id} className="relative md:grid md:grid-cols-2 md:items-center md:gap-10">
                  {/* node dot */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-2 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <span className="block h-4 w-4 animate-breathe rounded-full bg-saffron shadow-glow ring-4 ring-cream" />
                  </span>

                  <motion.div
                    variants={left ? fromLeft : fromRight}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                    className={
                      left
                        ? "ml-12 md:col-start-1 md:ml-0 md:pr-12 md:text-right"
                        : "ml-12 md:col-start-2 md:ml-0 md:pl-12"
                    }
                  >
                    <div className="rounded-3xl border border-white/50 bg-white/45 p-7 shadow-glass backdrop-blur-md transition-all duration-500 hover:shadow-glow">
                      <div className={left ? "flex items-center gap-3 md:justify-end" : "flex items-center gap-3"}>
                        <Icon className="text-2xl text-saffron" />
                        <span className="text-xs font-medium uppercase tracking-eyebrow text-gold">
                          {item.label}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-brown">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-brown-muted">{item.body}</p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
