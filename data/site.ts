/**
 * Global site configuration — the single source of truth for brand,
 * navigation, contact details and SEO. Change it here, it changes everywhere.
 */
export const site = {
  name: "Hit Yatra",
  nameHindi: "हित यात्रा",
  tagline: "The Experience of Braj",
  description:
    "Hit Yatra is a spiritual pilgrimage through the sacred land of Braj — uniting devotees through Bhakti, Seva, Satsang and Radha Naam.",
  url: "https://hityatra.com",
  locale: "en_IN",

  contact: {
    phone: "+91 97377 97935",
    phoneHref: "tel:+919737797935",
    whatsapp: "919737797935",
    whatsappMessage: "Radhe Radhe 🌸 I would love to know more about Hit Yatra.",
  },

  socials: {
    akshay: {
      label: "Akshay Harivanshi",
      handle: "@akshay_harivanshi_",
      url: "https://www.instagram.com/akshay_harivanshi_",
    },
    hityatra: {
      label: "Hit Yatra",
      handle: "@hityatra_",
      url: "https://www.instagram.com/hityatra_",
    },
  },

  /** Optional background music. Drop a loop into /public/audio and point here. */
  audio: {
    src: "/audio/divine-flute.mp3",
    title: "Divine Music",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#timeline" },
  { label: "Places", href: "#places" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export function whatsappUrl(): string {
  const text = encodeURIComponent(site.contact.whatsappMessage);
  return `https://wa.me/${site.contact.whatsapp}?text=${text}`;
}
