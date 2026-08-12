"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems, faqEyebrow, faqTitle } from "@/data/faq";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

/**
 * A FAQ row that fades in as it enters and out as it leaves — both scroll
 * directions — via IntersectionObserver (whileInView), which works with Lenis
 * smooth-scroll. It's a soft opacity + gentle rise with NO blur: the old shared
 * reveal glitched here because it animated an 8px blur + 52px jump that kept
 * re-firing across the accordion's changing height.
 */
function FaqRow({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * FAQ — a calm accordion, one panel open at a time, with a gold "+" that
 * rotates into "×" and a smooth height reveal.
 */
export function Faq() {
  const [open, setOpen] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section id="faq" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={faqEyebrow} title={faqTitle} align="left" />

        <div className="mt-12 divide-y divide-gold/20 border-y border-gold/20">
          {faqItems.map((item) => {
            const isOpen = open === item.id;
            return (
              <FaqRow key={item.id}>
                <button
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-medium text-brown sm:text-xl">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-saffron transition-transform duration-500 ease-divine",
                      isOpen && "rotate-45 bg-saffron text-cream"
                    )}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-14 leading-relaxed text-brown-muted text-justify hyphens-auto">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FaqRow>
            );
          })}
        </div>
      </div>
    </section>
  );
}
