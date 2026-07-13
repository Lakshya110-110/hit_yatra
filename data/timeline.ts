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
}

export const timelineEyebrow = "The walk";
export const timelineTitle = "Sacred Journey";
export const timelineIntro = "January 2026 — the journey begins.";

export const journeyStops: JourneyStop[] = [
  { id: "vrindavan", title: "Vrindavan", caption: "Where the leelas of Lal Ji still echo through every kunj.", glyph: "🌿", warmth: 0.08 },
  { id: "barsana", title: "Barsana", caption: "The village of Ladli Ji, radiant on its sacred hill.", glyph: "🏔️", warmth: 0.22 },
  { id: "nandgaon", title: "Nandgaon", caption: "Home of Nand Baba, alive with the joy of Braj.", glyph: "🛕", warmth: 0.38 },
  { id: "govardhan", title: "Govardhan", caption: "The hill lifted on a finger — the parikrama of surrender.", glyph: "⛰️", warmth: 0.55 },
  { id: "kirtan", title: "Kirtan", caption: "Voices rising as one, Radha Naam upon every breath.", glyph: "🎶", warmth: 0.7 },
  { id: "seva", title: "Seva", caption: "Love made visible — service to the dham and its people.", glyph: "🤲", warmth: 0.84 },
  { id: "blessings", title: "Blessings", caption: "Grace received, carried home in every heart.", glyph: "🌸", warmth: 1 },
];
