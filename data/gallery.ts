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
  | "Sakhi Sewa"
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
  "Sakhi Sewa",
  "Moments",
  "Blessings",
];

export const galleryItems: GalleryItem[] = [
  // ── Darshan ─────────────────────────────────────────────────────────────
  { id: "d1", category: "Darshan", type: "image", src: "/images/gallery/p72.jpg", caption: "Shri Radha–Krishna, adorned for darshan", span: "lg", tone: 0.5 },
  { id: "guru", category: "Darshan", type: "image", src: "/images/hit-yatra-guru.jpg", caption: "In sacred presence", span: "lg", tone: 0.5 },
  { id: "d2", category: "Darshan", type: "image", src: "/images/gallery/p25.jpg", caption: "A lotus offered at the feet", span: "md", tone: 0.6 },
  { id: "d3", category: "Darshan", type: "image", src: "/images/gallery/p37.jpg", caption: "Evening shringar at the temple", span: "md", tone: 0.4 },
  { id: "d4", category: "Darshan", type: "image", src: "/images/gallery/p68.jpg", caption: "The divine couple beneath the trees", span: "sm", tone: 0.55 },
  { id: "d5", category: "Darshan", type: "image", src: "/images/gallery/p66.jpg", caption: "Before the golden sun-disc", span: "md", tone: 0.5 },

  // ── Kirtan / Satsang ────────────────────────────────────────────────────
  { id: "k1", category: "Kirtan", type: "image", src: "/images/gallery/p04.jpg", caption: "A festive night of kirtan", span: "md", tone: 0.35 },
  { id: "k2", category: "Kirtan", type: "image", src: "/images/gallery/p27.jpg", caption: "Satsang gathered in the shade", span: "sm", tone: 0.62 },

  // ── Parikrama ───────────────────────────────────────────────────────────
  { id: "p1", category: "Parikrama", type: "image", src: "/images/gallery/p32.jpg", caption: "The chhatri upon the sacred kund", span: "lg", tone: 0.3 },
  { id: "p2", category: "Parikrama", type: "image", src: "/images/gallery/p34.jpg", caption: "Yamuna aarti at dusk", span: "md", tone: 0.25 },

  // ── Seva ────────────────────────────────────────────────────────────────
  { id: "s1", category: "Seva", type: "image", src: "/images/gallery/p74.jpg", caption: "Shringar seva — dressing the deities", span: "md", tone: 0.45 },
  { id: "s2", category: "Seva", type: "image", src: "/images/gallery/p45.jpg", caption: "Lamps lit in loving service", span: "sm", tone: 0.7 },
  { id: "s4", category: "Seva", type: "image", src: "/images/gallery/p23.jpg", caption: "Carrying the deities with loving care", span: "lg", tone: 0.4 },
  { id: "s5", category: "Seva", type: "image", src: "/images/gallery/p46.jpg", caption: "Evening lamps offered in the dark", span: "md", tone: 0.72 },
  { id: "s6", category: "Seva", type: "image", src: "/images/gallery/p16.jpg", caption: "In service, the deities held close", span: "sm", tone: 0.5 },
  { id: "s7", category: "Seva", type: "image", src: "/images/gallery/p60.jpg", caption: "A quiet offering before the beloved form", span: "md", tone: 0.55 },

  // ── Moments ─────────────────────────────────────────────────────────────
  { id: "m1", category: "Moments", type: "image", src: "/images/gallery/p03.jpg", caption: "Temple silhouette at golden hour", span: "lg", tone: 0.2 },
  { id: "m2", category: "Moments", type: "image", src: "/images/gallery/p43.jpg", caption: "Stillness at the kund", span: "sm", tone: 0.3 },
  { id: "m3", category: "Moments", type: "image", src: "/images/gallery/p35.jpg", caption: "Boats upon the Yamuna", span: "md", tone: 0.28 },

  // ── Blessings ───────────────────────────────────────────────────────────
  { id: "b1", category: "Blessings", type: "image", src: "/images/gallery/p62.jpg", caption: "At the guru's charan", span: "lg", tone: 0.85 },
  { id: "b2", category: "Blessings", type: "image", src: "/images/gallery/p61.jpg", caption: "A head bowed at the sacred feet", span: "md", tone: 0.8 },
  { id: "b3", category: "Blessings", type: "image", src: "/images/gallery/p63.jpg", caption: "Resting in garlands of grace", span: "sm", tone: 0.75 },

  // ── Deity darshan videos ────────────────────────────────────────────────
  // Cinematic clips of the shringar and darshan of Shri Radha–Krishna. They
  // play on hover in the masonry and with controls in the lightbox; each has a
  // poster frame (auto-extracted) so the tile is never black before it loads.
  { id: "v-7816", category: "Darshan", type: "video", src: "/videos/MVI_7816.mp4", poster: "/images/gallery/vposter-7816.jpg", caption: "The divine couple, adorned", span: "lg", tone: 0.5 },
  { id: "v-7817", category: "Darshan", type: "video", src: "/videos/MVI_7817.mp4", poster: "/images/gallery/vposter-7817.jpg", caption: "Shri Radha–Krishna at darshan", span: "md", tone: 0.5 },
  { id: "v-7710", category: "Darshan", type: "video", src: "/videos/MVI_7710.mp4", poster: "/images/gallery/vposter-7710.jpg", caption: "Draped in bandhani and gold", span: "sm", tone: 0.5 },
  { id: "v-7640", category: "Darshan", type: "video", src: "/videos/MVI_7640.mp4", poster: "/images/gallery/vposter-7640.jpg", caption: "The golden shringar of the Lord", span: "md", tone: 0.5 },
  { id: "v-7958", category: "Darshan", type: "video", src: "/videos/MVI_7958.mp4", poster: "/images/gallery/vposter-7958.jpg", caption: "Garlanded in jasmine", span: "sm", tone: 0.55 },
  { id: "v-7760", category: "Kirtan", type: "video", src: "/videos/MVI_7760.mp4", poster: "/images/gallery/vposter-7760.jpg", caption: "The flute that calls the heart", span: "md", tone: 0.4 },
  { id: "v-7804", category: "Seva", type: "video", src: "/videos/MVI_7804.mp4", poster: "/images/gallery/vposter-7804.jpg", caption: "Shringar seva — adorning the deity", span: "md", tone: 0.45 },
  { id: "v-7638", category: "Seva", type: "video", src: "/videos/MVI_7638.mp4", poster: "/images/gallery/vposter-7638.jpg", caption: "Every ornament placed with love", span: "sm", tone: 0.5 },
  { id: "v-7709", category: "Seva", type: "video", src: "/videos/MVI_7709.mp4", poster: "/images/gallery/vposter-7709.jpg", caption: "Carrying the Lord through Braj", span: "md", tone: 0.4 },
  { id: "v-7953", category: "Seva", type: "video", src: "/videos/MVI_7953.mp4", poster: "/images/gallery/vposter-7953.jpg", caption: "Offerings tied with devotion", span: "sm", tone: 0.5 },
  { id: "v-7803", category: "Sakhi Sewa", type: "video", src: "/videos/MVI_7803.mp4", poster: "/images/gallery/vposter-7803.jpg", caption: "Priya-Lal seva, offered with love", span: "md", tone: 0.55 },
  { id: "v-7778", category: "Sakhi Sewa", type: "video", src: "/videos/MVI_7778.mp4", poster: "/images/gallery/vposter-7778.jpg", caption: "A tender moment of Sakhi Sewa", span: "sm", tone: 0.6 },
  { id: "v-7937", category: "Blessings", type: "video", src: "/videos/MVI_7937.mp4", poster: "/images/gallery/vposter-7937.jpg", caption: "Petals and marigold for the Lord", span: "md", tone: 0.85 },
  { id: "v-7945", category: "Blessings", type: "video", src: "/videos/MVI_7945.mp4", poster: "/images/gallery/vposter-7945.jpg", caption: "Garlands of grace", span: "sm", tone: 0.8 },
];
