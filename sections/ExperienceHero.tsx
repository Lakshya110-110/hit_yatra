'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';

/**
 * Hit Yatra "Darshan" experience — the scroll-to-expand media hero, driven by
 * the real Braj video (sunlight through the groves) over the Krishna
 * Janmabhoomi temple background. Title stays true to the site: "Hit Yatra".
 *
 * Lives on its own route (/experience) where Lenis smooth-scroll is disabled,
 * because this component takes over the wheel/touch scroll while the media
 * expands — see components/providers/SmoothScrollProvider.tsx.
 */
export function ExperienceHero() {
  useEffect(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('resetSection'));
  }, []);

  return (
    <div className="min-h-screen">
      {/* quiet way back to the main pilgrimage */}
      <Link
        href="/"
        className="fixed left-5 top-24 z-50 flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-sm text-cream backdrop-blur-md transition-colors hover:bg-black/50"
      >
        <FiArrowLeft /> Home
      </Link>

      <ScrollExpandMedia
        mediaType="video"
        mediaSrc="/videos/hit-yatra-braj.mp4"
        posterSrc="/images/hit-yatra-poster.jpg"
        bgImageSrc="/images/hit-yatra-temple.webp"
        title="Hit Yatra"
        date="The Experience of Braj"
        scrollToExpand="Scroll to enter Braj"
        textBlend
      >
        <ExperienceContent />
      </ScrollExpandMedia>
    </div>
  );
}

function ExperienceContent() {
  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="mb-6 font-display text-3xl font-bold text-brown">
        Every step a prayer
      </h2>
      <p className="mb-8 text-lg leading-relaxed text-brown-muted">
        Hit Yatra is more than a journey — it is an experience of devotion, love
        and divine remembrance. Rooted in the eternal grace of Shri Radha Vallabh
        Lal Ji, every step through the sacred land of Braj brings devotees closer
        to the bliss of Radha Naam, heartfelt kirtan, and the timeless leelas of
        Ladli Ji and Lal Ji.
      </p>
      <p className="mb-10 text-lg leading-relaxed text-brown-muted">
        From the divine streets of Barsana and Vrindavan to moments of soulful
        sankirtan and satsang, Hit Yatra unites hearts in seva, bhakti and
        spiritual joy — a path where every chant becomes a prayer, every
        destination becomes a blessing, and every devotee becomes part of one
        divine family.
      </p>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/#timeline"
          className="rounded-full bg-brown px-6 py-3 font-medium text-cream transition-colors duration-500 hover:bg-saffron"
        >
          Explore the journey
        </Link>
        <Link
          href="/#contact"
          className="rounded-full border border-gold/50 bg-white/40 px-6 py-3 font-medium text-brown backdrop-blur-md transition-colors duration-500 hover:border-gold"
        >
          Join the Yatra
        </Link>
      </div>
    </div>
  );
}

export default ExperienceHero;
