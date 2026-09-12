"use client";

import {
  FiCoffee,
  FiHeart,
  FiHome,
  FiMap,
  FiMusic,
  FiSun,
  FiTruck,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger, VIEWPORT } from "@/animations/variants";
import {
  eventCategories,
  travelDescription,
  travelEyebrow,
  travelInclusions,
  travelTitle,
} from "@/data/travel";

const inclusionIcons: Record<string, IconType> = {
  stay: FiHome,
  bus: FiTruck,
  meals: FiCoffee,
  explore: FiMap,
};

const eventIcons: Record<string, IconType> = {
  kirtan: FiMusic,
  "priyalal-sewa": FiHeart,
  "sakhi-sewa": FiHeart,
  "sant-kripa": FiSun,
  "braj-darshan": FiMap,
};

export function Travel() {
  return (
    <section id="travel" className="relative overflow-hidden bg-twilight px-6 py-20 text-offwhite sm:py-28">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow={travelEyebrow} title={travelTitle} tone="light" />
        <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-offwhite/70 sm:text-lg">
          {travelDescription}
        </p>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {travelInclusions.map((item) => {
            const Icon = inclusionIcons[item.id] ?? FiMap;
            return (
              <motion.article
                key={item.id}
                variants={fadeUp}
                className="relative min-w-0 overflow-hidden rounded-3xl border border-white/35 bg-white/[0.12] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/[0.09]"
              >
                <Icon className="text-beige" size={23} aria-hidden />
                <h3 className="mt-7 font-display text-2xl text-offwhite">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-offwhite/65">{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-20 border-t border-offwhite/15 pt-10 sm:mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-eyebrow text-beige">What awaits</p>
              <h3 className="mt-3 font-display text-3xl text-offwhite sm:text-4xl">Gathered in devotion</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-offwhite/60 sm:text-right">
              Every event is a doorway into the living rhythm of Braj.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            {eventCategories.map((event) => {
              const Icon = eventIcons[event.id] ?? FiHeart;
              return (
                <motion.article
                  key={event.id}
                  variants={fadeUp}
                  className="relative min-w-0 overflow-hidden rounded-3xl border border-white/30 bg-white/[0.1] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl transition-colors duration-300 hover:border-white/60 hover:bg-white/[0.16]"
                >
                  <Icon className="text-beige" size={20} aria-hidden />
                  <h4 className="mt-5 font-display text-xl text-offwhite">{event.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-offwhite/60">{event.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
