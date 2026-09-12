"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SceneTile } from "@/components/backgrounds/SceneTile";
import { resolveMedia } from "@/lib/cloudinary";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import {
  galleryItems,
  galleryCategories,
  galleryEyebrow,
  galleryTitle,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

/**
 * Gallery — a stable responsive grid with animated category filtering and a
 * cinematic lightbox (keyboard + arrow navigation). Images, videos, and
 * animated SVG placeholders all share the same predictable tile geometry.
 */
export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  // Only hover-capable (desktop) devices get the inline <video> that plays on
  // hover; touch devices show the poster still (no iOS native mute button, and
  // the clip still plays in the lightbox on tap).
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");

  const items = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, next, prev]);

  return (
    <section id="gallery" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={galleryEyebrow} title={galleryTitle} />

        {/* filter chips */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-all duration-500 ease-divine",
                filter === cat
                  ? "border-saffron bg-saffron text-cream shadow-glow"
                  : "border-gold/30 bg-white/40 text-brown-muted backdrop-blur-md hover:border-gold hover:text-brown"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* stable media grid: every tile keeps the same frame while loading */}
        <motion.div layout className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightbox(i)}
                data-cursor="grow"
                className={cn(
                  "group relative block aspect-[4/3] min-h-0 w-full overflow-hidden rounded-2xl border border-white/40 shadow-soft"
                )}
              >
                {item.src ? (
                  item.type === "video" ? (
                    canHover ? (
                      <video
                        className="h-full w-full object-cover"
                        muted
                        loop
                        playsInline
                        preload="none"
                        aria-label={item.caption}
                        poster={item.poster ? resolveMedia(item.poster) : undefined}
                        onMouseEnter={(e) => {
                          void e.currentTarget.play().catch(() => undefined);
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                      >
                        <source src={resolveMedia(item.src)} />
                      </video>
                    ) : (
                      <Image
                        src={resolveMedia(item.poster || item.src)}
                        alt={item.caption}
                        fill
                        loading="lazy"
                        sizes="(max-width:768px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[1200ms] ease-divine group-hover:scale-110"
                      />
                    )
                  ) : (
                    <Image
                      src={resolveMedia(item.src)}
                      alt={item.caption}
                      fill
                        loading="lazy"
                      sizes="(max-width:768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-divine group-hover:scale-110"
                    />
                  )
                ) : (
                  <SceneTile warmth={item.tone} variant={i % 2 === 0 ? "temple" : "grove"} />
                )}

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brown/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-sm font-medium text-cream">{item.caption}</span>
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-white/70 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-brown backdrop-blur-md">
                  {item.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && items[lightbox] && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={items[lightbox].caption}
          >
            <div className="absolute inset-0 bg-twilight/90 backdrop-blur-xl" onClick={close} />

            <button onClick={close} aria-label="Close" className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20">
              <FiX size={22} />
            </button>
            <button onClick={prev} aria-label="Previous" className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20 sm:left-8">
              <FiChevronLeft size={26} />
            </button>
            <button onClick={next} aria-label="Next" className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20 sm:right-8">
              <FiChevronRight size={26} />
            </button>

            <motion.figure
              key={items[lightbox].id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-twilight">
                {items[lightbox].src ? (
                  items[lightbox].type === "video" ? (
                    <video
                      src={resolveMedia(items[lightbox].src)}
                      poster={items[lightbox].poster ? resolveMedia(items[lightbox].poster) : undefined}
                      className="h-full w-full object-contain"
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <Image src={resolveMedia(items[lightbox].src)} alt={items[lightbox].caption} fill className="object-contain" />
                  )
                ) : (
                  <SceneTile warmth={items[lightbox].tone} variant="temple" />
                )}
              </div>
              <figcaption className="mt-4 font-quote text-lg italic text-cream/90">
                {items[lightbox].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
