"use client";

import { motion } from "framer-motion";
import { WaterRippleImage } from "@/components/ui/water-ripple-image";
import { maskUp } from "@/animations/variants";

/**
 * Finale — dusk. The journey ends at the guru's charan: the feet fill the
 * screen beneath a slow flow of sacred water (a charanamrit-like ripple), and
 * the closing vow is offered above. A quiet, devotional close before the footer.
 */
export function Finale() {
  const lines = ["The journey ends.", "The devotion remains."];

  return (
    <section
      id="finale"
      className="relative flex min-h-[100svh] w-full items-start justify-center overflow-hidden bg-twilight"
    >
      {/* the guru's charan under a slow water ripple — full-bleed */}
      <div aria-hidden className="absolute inset-0">
        <WaterRippleImage
          src="/images/hit-yatra-charan.jpg"
          blueish={0.35}
          scale={7}
          illumination={0.12}
          surfaceDistortion={0.02}
          waterDistortion={0.015}
        />
        {/* scrim: darken top for the vow + a soft base, keep the feet luminous */}
        <div className="absolute inset-0 bg-gradient-to-b from-twilight/85 via-twilight/10 to-twilight/45" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_75%,transparent_35%,rgba(28,18,6,0.35)_100%)]" />
      </div>

      {/* the closing vow, offered above */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-[13vh] text-center">
        <div className="space-y-2 [text-shadow:0_2px_20px_rgba(0,0,0,0.55)]">
          {lines.map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.p
                variants={maskUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, margin: "-15%" }}
                transition={{ delay: i * 0.25 }}
                className="font-quote text-[clamp(2rem,6vw,4.5rem)] italic leading-tight text-cream"
              >
                {line}
              </motion.p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
