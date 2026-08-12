/**
 * Sacred Places — premium expandable cards, fully data-driven.
 *
 * `image` accepts a local path ("/images/places/barsana.jpg"), a remote URL, or
 * a Cloudinary public id (resolved via lib/cloudinary). When empty, the card
 * renders an animated SVG scene keyed by `scene`, so the site is beautiful with
 * zero photos and upgrades instantly the moment you add real ones.
 */
export type PlaceScene = "hill" | "temple" | "river" | "grove";

export interface Place {
  id: string;
  name: string;
  subtitle: string;
  scene: PlaceScene;
  image?: string;
  history: string;
  importance: string;
  location: string;
  mapUrl: string;
  gallery: string[];
}

export const placesEyebrow = "Sacred ground";
export const placesTitle = "Sacred Places";

export const places: Place[] = [
  {
    id: "barsana",
    name: "Barsana",
    subtitle: "The land of Ladli Ji",
    scene: "hill",
    image: "/images/gallery/p09.jpg",
    history:
      "Barsana is revered as the birthplace of Shri Radha Rani. Crowning its four hills stands the Shriji Temple, its rose-gold sandstone glowing at dawn.",
    importance:
      "Every stone here sings of Radha's love. Devotees climb the sacred hill to seek the grace of Ladli Ji, the very heart of Braj bhakti.",
    location: "Barsana, Mathura District, Uttar Pradesh",
    mapUrl: "https://maps.google.com/?q=Barsana+Radha+Rani+Temple",
    gallery: [],
  },
  {
    id: "vrindavan",
    name: "Vrindavan",
    subtitle: "The forest of divine play",
    scene: "grove",
    image: "/images/gallery/p38.jpg",
    history:
      "Home to thousands of temples, Vrindavan is where the eternal leelas of Radha and Krishna unfold. The Radha Vallabh Temple remains its devotional soul.",
    importance:
      "It is said that the dust of Vrindavan is more precious than gold. To chant Radha Naam here is to step directly into the leela.",
    location: "Vrindavan, Mathura District, Uttar Pradesh",
    mapUrl: "https://maps.google.com/?q=Radha+Vallabh+Temple+Vrindavan",
    gallery: [],
  },
  {
    id: "nandgaon",
    name: "Nandgaon",
    subtitle: "The home of Nand Baba",
    scene: "temple",
    image: "/images/gallery/p65.jpg",
    history:
      "Nandgaon rests upon Nandishwar Hill, the childhood home of Lal Ji. The Nand Bhavan temple looks lovingly across the fields toward Barsana.",
    importance:
      "The playful bond between Nandgaon and Barsana lives on in the joyous Lathmar festivities and the eternal love of Braj.",
    location: "Nandgaon, Mathura District, Uttar Pradesh",
    mapUrl: "https://maps.google.com/?q=Nand+Bhavan+Nandgaon",
    gallery: [],
  },
  {
    id: "govardhan",
    name: "Govardhan",
    subtitle: "The hill of surrender",
    scene: "hill",
    image: "/images/gallery/p32.jpg",
    history:
      "Govardhan Hill was lifted by Krishna to shelter Braj from the storm. Its 21-kilometre parikrama is walked by millions in devotion.",
    importance:
      "To circle Govardhan is to offer one's ego at the feet of the Lord — the parikrama of complete surrender.",
    location: "Govardhan, Mathura District, Uttar Pradesh",
    mapUrl: "https://maps.google.com/?q=Govardhan+Hill+Parikrama",
    gallery: [],
  },
];
