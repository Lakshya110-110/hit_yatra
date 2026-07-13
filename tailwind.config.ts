import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--cream)",
        offwhite: "var(--offwhite)",
        beige: "var(--beige)",
        saffron: "var(--saffron)",
        gold: "var(--gold)",
        "soft-yellow": "var(--soft-yellow)",
        brown: "var(--brown)",
        "brown-muted": "var(--brown-muted)",
        twilight: "var(--twilight)",
      },
      fontFamily: {
        display: ["var(--font-sf)", "system-ui", "sans-serif"],
        body: ["var(--font-sf)", "system-ui", "sans-serif"],
        sans: ["var(--font-sf)", "system-ui", "sans-serif"],
        quote: ["var(--font-sf)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.28em",
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(58, 42, 26, 0.35)",
        glow: "0 0 60px -10px rgba(232, 147, 58, 0.45)",
        glass: "0 12px 40px -12px rgba(58, 42, 26, 0.25)",
      },
      backgroundImage: {
        "dawn": "linear-gradient(180deg, var(--soft-yellow) 0%, var(--cream) 45%, var(--offwhite) 100%)",
        "dusk": "linear-gradient(180deg, #3a1f0c 0%, #24140a 55%, var(--twilight) 100%)",
      },
      transitionTimingFunction: {
        divine: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        breathe: "breathe 4s ease-in-out infinite",
        floatY: "floatY 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
