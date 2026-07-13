import { Inter } from "next/font/google";

/**
 * Typography system — unified on the SF Pro system stack (see `--font-sf` in
 * globals.css). Inter is loaded as the free, cross-platform fallback that
 * renders on any device where real SF Pro isn't installed. Cinzel / Cormorant
 * have been retired in favour of this single clean typeface.
 */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const fontVariables = inter.variable;
