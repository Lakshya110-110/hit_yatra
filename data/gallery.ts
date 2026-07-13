/**
 * Gallery — Pinterest-style masonry, category-filtered, lightbox-ready.
 *
 * Each item can be an image or a video. `src` empty → an animated SVG "moment"
 * tile is rendered (keyed by `tone`) so the masonry looks alive before real
 * media exists. Drop files into /public/images or point `src` at Cloudinary.
 */
export type GalleryCategory =
  | "Darshan"
  | "Kirtan"
  | "Parikrama"
  | "Seva"
  | "Moments"
  | "Blessings";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  type: "image" | "video";
  src: string;
  poster?: string;
  caption: string;
  /** visual weight in the masonry: tall tiles span more rows */
  span: "sm" | "md" | "lg";
  tone: number; // 0..1 warmth for the placeholder scene
}

export const galleryEyebrow = "Moments of grace";
export const galleryTitle = "Gallery";

export const galleryCategories: (GalleryCategory | "All")[] = [
  "All",
  "Darshan",
  "Kirtan",
  "Parikrama",
  "Seva",
  "Moments",
  "Blessings",
];

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "Darshan", type: "image", src: "", caption: "Morning darshan at Shriji", span: "lg", tone: 0.15 },
  { id: "g2", category: "Kirtan", type: "image", src: "", caption: "Voices rising in sankirtan", span: "md", tone: 0.4 },
  { id: "g3", category: "Parikrama", type: "image", src: "", caption: "The Govardhan parikrama", span: "sm", tone: 0.55 },
  { id: "g4", category: "Seva", type: "image", src: "", caption: "Seva at the dham", span: "md", tone: 0.7 },
  { id: "g5", category: "Moments", type: "image", src: "", caption: "A quiet moment of prayer", span: "sm", tone: 0.3 },
  { id: "g6", category: "Blessings", type: "image", src: "", caption: "Blessings of Ladli Ji", span: "lg", tone: 0.85 },
  { id: "guru", category: "Darshan", type: "image", src: "/images/hit-yatra-guru.jpg", caption: "In sacred presence", span: "lg", tone: 0.5 },
  { id: "g7", category: "Darshan", type: "image", src: "", caption: "Evening aarti glow", span: "md", tone: 0.5 },
  { id: "g8", category: "Kirtan", type: "image", src: "", caption: "Radha Naam upon every breath", span: "sm", tone: 0.62 },
  { id: "g9", category: "Parikrama", type: "image", src: "", caption: "Footsteps of the faithful", span: "md", tone: 0.25 },
  { id: "g10", category: "Moments", type: "image", src: "", caption: "Petals and prayer", span: "sm", tone: 0.9 },
  { id: "g11", category: "Seva", type: "image", src: "", caption: "Hands joined in service", span: "lg", tone: 0.45 },
  { id: "g12", category: "Blessings", type: "image", src: "", caption: "Grace carried home", span: "md", tone: 0.75 },
];
