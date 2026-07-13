import type { Metadata } from "next";
import { ExperienceHero } from "@/sections/ExperienceHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience Braj",
  description: `An immersive darshan — scroll to expand and enter the sacred land of Braj with ${site.name}.`,
  alternates: { canonical: `${site.url}/experience` },
};

/**
 * /experience — the scroll-to-expand cinematic darshan. Rendered outside the
 * Lenis-driven flow (the provider skips this route) so the media component can
 * own the scroll while it expands.
 */
export default function ExperiencePage() {
  return <ExperienceHero />;
}
