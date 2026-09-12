"use client";

import { ZoomParallax } from "@/components/ui/zoom-parallax";

/**
 * A cinematic zoom-parallax "darshan" — the central portrait expands to fill
 * the screen as you scroll, framed by the sacred land of Braj. The centre image
 * (index 0) is the one that grows; the rest drift and scale around it.
 *
 * All imagery is self-contained: real photos plus warm SVG scenes rendered as
 * data URIs, so nothing depends on an external host.
 */

// ── warm SVG scene as a data URI (peripheral imagery) ──────────────────────
function hex(h: string) {
  return [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ] as const;
}
function mix(a: string, b: string, t: number) {
  const A = hex(a);
  const B = hex(b);
  const c = (i: number) => Math.round(A[i] + (B[i] - A[i]) * t);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
}
function scene(w: number, v: "hill" | "temple" | "grove") {
  const top = mix("#F6E7B8", "#E8933A", w);
  const bot = mix("#FDFBF7", "#C9662B", w);
  const land = mix("#C9A24B", "#3A2A1A", 0.4 + w * 0.4);
  let body = "";
  if (v === "hill") {
    body = `<path d='M0 320 Q160 220 340 300 T640 280 V420 H0Z' fill='${land}'/><path d='M0 360 Q200 300 380 350 T640 340 V420 H0Z' fill='${land}' opacity='0.8'/>`;
  } else if (v === "temple") {
    body = `<path d='M0 350 H640 V420 H0Z' fill='${land}'/><path d='M270 350 V210 q50 -95 50 -120 q0 25 50 120 V350Z' fill='${land}'/><rect x='314' y='70' width='12' height='28' fill='${land}'/>`;
  } else {
    body = `<path d='M0 340 H640 V420 H0Z' fill='${land}'/><g fill='${land}'><rect x='114' y='280' width='12' height='70'/><circle cx='120' cy='276' r='42'/><rect x='294' y='270' width='12' height='80'/><circle cx='300' cy='266' r='50'/><rect x='494' y='285' width='12' height='70'/><circle cx='500' cy='281' r='40'/></g>`;
  }
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='420' viewBox='0 0 640 420'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${top}'/><stop offset='1' stop-color='${bot}'/></linearGradient>` +
    `<radialGradient id='s' cx='50%' cy='30%' r='45%'><stop offset='0' stop-color='#FFF6DE'/><stop offset='1' stop-color='#FFF6DE' stop-opacity='0'/></radialGradient></defs>` +
    `<rect width='640' height='420' fill='url(#g)'/><circle cx='320' cy='140' r='170' fill='url(#s)'/><circle cx='320' cy='140' r='40' fill='#FFF3D0'/>${body}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const images = [
  { src: "/images/hit-yatra-guru.jpg", alt: "In sacred presence" }, // 0 · centre — zooms to fill
  { src: "/images/hit-yatra-temple.webp", alt: "The temples of Braj" }, // 1 · top
  { src: "/images/gallery/p42.jpg", alt: "The lanes of Vrindavan" }, // 2 · left
  { src: "/images/gallery/p59.jpg", alt: "A dham beside the sacred waters" }, // 3 · right
  { src: "/images/hit-yatra-poster.jpg", alt: "Sunlight through Braj" }, // 4 · lower
  { src: "/images/gallery/p32.jpg", alt: "The chhatri upon the kund" }, // 5 · lower pane
  { src: "/images/gallery/p03.jpg", alt: "Braj at golden hour" }, // 6 · small
];

export function GuruDarshan() {
  return (
    <section id="darshan" className="relative">
      {/* lead-in */}
      <div className="relative flex h-[46vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-eyebrow text-gold">
          <span className="h-px w-8 bg-gold/60" aria-hidden />
          Sant kripa
          <span className="h-px w-8 bg-gold/60" aria-hidden />
        </p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold text-brown">
          In the grace of a saint
        </h2>
        <p className="mt-4 max-w-md font-quote text-lg italic text-brown-muted">
          Scroll slowly, and let the blessing of sacred company draw close.
        </p>
      </div>

      <ZoomParallax images={images} />

      <div className="h-[12vh]" />
    </section>
  );
}

export default GuruDarshan;
