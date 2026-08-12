import { Inter, Cormorant } from "next/font/google";

/**
 * Typography system.
 *
 * Cormorant is the site-wide display/body typeface — an elegant, calligraphic
 * serif that matches the reference the client provided. It is loaded from Google
 * Fonts (free, no self-hosting needed) and leads the `--font-primary` stack in
 * globals.css.
 *
 * Inter remains loaded as the neutral sans fallback (`--font-inter`, still part
 * of the `--font-sf` system stack) for any UI that opts back into a sans face.
 */
export const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const fontVariables = `${cormorant.variable} ${inter.variable}`;
