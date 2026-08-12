/**
 * Sacred Journey Timeline — the emotional centrepiece.
 * Each stop is a step of the walk through Braj. `warmth` (0→1) lets the
 * background deepen from dawn to dusk as the pilgrimage advances.
 */
export interface JourneyStop {
  id: string;
  title: string;
  caption: string;
  glyph: string;
  warmth: number;
  /** Optional clip played softly-blurred behind the step. */
  video?: string;
  /** Poster still for the video (shown before it loads). */
  poster?: string;
}

export const timelineEyebrow = "The walk";
export const timelineTitle = "Sacred Journey";
export const timelineIntro = "January 2026 — the journey begins.";

export const journeyStops: JourneyStop[] = [
  { id: "vrindavan", title: "Vrindavan", caption: "Where the leelas of Lal Ji still echo through every kunj.", glyph: "🌿", warmth: 0.08, video: "/videos/MVI_7816.mp4", poster: "/images/gallery/vposter-7816.jpg" },
  { id: "barsana", title: "Barsana", caption: "The village of Ladli Ji, radiant on its sacred hill.", glyph: "🏔️", warmth: 0.22, video: "/videos/MVI_7958.mp4", poster: "/images/gallery/vposter-7958.jpg" },
  { id: "nandgaon", title: "Nandgaon", caption: "Home of Nand Baba, alive with the joy of Braj.", glyph: "🛕", warmth: 0.38, video: "/videos/MVI_7710.mp4", poster: "/images/gallery/vposter-7710.jpg" },
  { id: "govardhan", title: "Govardhan", caption: "The hill lifted on a finger — the parikrama of surrender.", glyph: "⛰️", warmth: 0.55, video: "/videos/MVI_7709.mp4", poster: "/images/gallery/vposter-7709.jpg" },
  { id: "kirtan", title: "Kirtan", caption: "Voices rising as one, Radha Naam upon every breath.", glyph: "🎶", warmth: 0.7, video: "/videos/MVI_7760.mp4", poster: "/images/gallery/vposter-7760.jpg" },
  { id: "seva", title: "Seva", caption: "Love made visible — service to the dham and its people.", glyph: "🤲", warmth: 0.84, video: "/videos/MVI_7804.mp4", poster: "/images/gallery/vposter-7804.jpg" },
  { id: "blessings", title: "Blessings", caption: "Grace received, carried home in every heart.", glyph: "🌸", warmth: 1, video: "/videos/MVI_7937.mp4", poster: "/images/gallery/vposter-7937.jpg" },
];
