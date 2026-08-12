"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiMapPin, FiX, FiArrowUpRight } from "react-icons/fi";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SceneTile } from "@/components/backgrounds/SceneTile";
import { fadeUp, stagger, VIEWPORT } from "@/animations/variants";
import { resolveMedia } from "@/lib/cloudinary";
import { places, placesEyebrow, placesTitle, type Place } from "@/data/places";

/**
 * Sacred Places — large premium cards with a slow image zoom on hover and an
 * expandable detail modal (History · Importance · Location · Gallery · Map).
 * Renders an animated SVG scene when a card has no real photo yet.
 */
export function Places() {
  const [active, setActive] = useState<Place | null>(null);

  return (
    <section id="places" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={placesEyebrow} title={placesTitle} />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2"
        >
          {places.map((place, i) => (
            <motion.button
              key={place.id}
              variants={fadeUp}
              onClick={() => setActive(place)}
              className="group relative block h-80 overflow-hidden rounded-3xl border border-white/40 text-left shadow-soft transition-all duration-500 ease-divine hover:shadow-glow sm:h-[26rem]"
              data-cursor="grow"
            >
              {/* media / scene */}
              <div className="absolute inset-0 scale-100 transition-transform duration-[1400ms] ease-divine group-hover:scale-110">
                {place.image ? (
                  <Image src={resolveMedia(place.image)} alt={place.name} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover" />
                ) : (
                  <SceneTile warmth={0.2 + i * 0.22} variant={place.scene} />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                <div className="translate-y-2 transition-transform duration-500 ease-divine group-hover:translate-y-0">
                  <p className="text-xs uppercase tracking-eyebrow text-gold">{place.subtitle}</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-cream">{place.name}</h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-cream/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    Explore <FiArrowUpRight />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {active && <PlaceModal place={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

function PlaceModal({ place, onClose }: { place: Place; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={place.name}
    >
      <div className="absolute inset-0 bg-brown/50 backdrop-blur-md" />
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/50 bg-cream shadow-soft"
      >
        <div className="relative h-56 w-full overflow-hidden">
          {place.image ? (
            <Image src={resolveMedia(place.image)} alt={place.name} fill className="object-cover" />
          ) : (
            <SceneTile warmth={0.5} variant={place.scene} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-cream to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-brown backdrop-blur-md transition-colors hover:bg-white"
          >
            <FiX size={20} />
          </button>
          <div className="absolute bottom-4 left-6">
            <p className="text-xs uppercase tracking-eyebrow text-gold">{place.subtitle}</p>
            <h3 className="font-display text-4xl font-semibold text-brown">{place.name}</h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <Detail label="Temple History" text={place.history} />
          <Detail label="Importance" text={place.importance} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-eyebrow text-gold">Location</p>
              <p className="mt-2 flex items-start gap-2 text-brown-muted">
                <FiMapPin className="mt-1 shrink-0 text-saffron" />
                {place.location}
              </p>
            </div>
            <a
              href={place.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 self-end rounded-full bg-brown px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-saffron"
            >
              <FiMapPin /> Open in Maps
            </a>
          </div>

          {/* Gallery slot — fills automatically when data provides images */}
          {place.gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {place.gallery.map((g, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={resolveMedia(g)} alt={`${place.name} ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Detail({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-eyebrow text-gold">{label}</p>
      <p className="mt-2 leading-relaxed text-brown-muted text-justify hyphens-auto">{text}</p>
    </div>
  );
}
