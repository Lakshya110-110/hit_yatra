"use client";

import { useEffect, useRef, useState } from "react";

/** number of comet-trail dots that follow the pointer */
const TRAIL = 6;

/**
 * A fully custom cursor that REPLACES the native pointer with a warm, divine
 * pointer: a saffron core dot, a trailing ring that grows over links, and a
 * subtle comet trail.
 *
 * Visibility is guaranteed everywhere: the dot is saffron with a white ring AND
 * a thin dark outer outline, so it reads on the bright temple sky, the cream
 * sections and the dark video alike.
 *
 * The native cursor is hidden ONLY after this component mounts and adds the
 * `has-custom-cursor` class to <html> (see globals.css). If it never mounts
 * (touch device, or any failure) the native cursor stays — the pointer can
 * never fully disappear.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [enabled, setEnabled] = useState(false);

  // Enable only when a real pointer exists (skips touch-only devices).
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }
    const dot = dotRef.current;
    const ring = ringRef.current;
    const halo = haloRef.current;
    if (!dot || !ring) return;

    // Hide the native cursor now that the custom one is on screen.
    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let haloX = mouseX;
    let haloY = mouseY;
    const tx = new Array(TRAIL).fill(mouseX);
    const ty = new Array(TRAIL).fill(mouseY);
    let raf = 0;

    // seed at centre so nothing flashes in the corner before the first move
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    if (halo) halo.style.transform = `translate(${haloX}px, ${haloY}px)`;

    const setVisible = (v: boolean) => {
      const op = v ? "1" : "0";
      dot.style.opacity = op;
      ring.style.opacity = op;
      if (halo) halo.style.opacity = op;
      trailRefs.current.forEach((el) => {
        if (el) el.style.opacity = v ? el.dataset.op ?? "0" : "0";
      });
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // core dot tracks the pointer exactly (no lag)
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      const t = e.target as HTMLElement;
      const interactive = t.closest?.(
        "a, button, [data-cursor='grow'], input, textarea, select, summary, [role='button']"
      );
      ring.dataset.hover = interactive ? "true" : "false";
    };

    const onDown = () => {
      ring.dataset.down = "true";
    };
    const onUp = () => {
      ring.dataset.down = "false";
    };
    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

      // divine halo: floats behind the pointer with a gentle lag
      haloX += (mouseX - haloX) * 0.14;
      haloY += (mouseY - haloY) * 0.14;
      if (halo) halo.style.transform = `translate(${haloX}px, ${haloY}px)`;

      // comet trail: each dot chases the one before it
      let px = mouseX;
      let py = mouseY;
      for (let i = 0; i < TRAIL; i++) {
        tx[i] += (px - tx[i]) * 0.35;
        ty[i] += (py - ty[i]) * 0.35;
        const el = trailRefs.current[i];
        if (el) el.style.transform = `translate(${tx[i]}px, ${ty[i]}px)`;
        px = tx[i];
        py = ty[i];
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* divine halo — a soft warm-gold aura that floats around the pointer.
          Outer div is positioned by JS; inner div carries the radial glow and a
          gentle breathing pulse (kept separate so position & pulse don't fight
          over `transform`). Sits behind the trail, ring and dot. */}
      <div
        ref={haloRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[98] -ml-[46px] -mt-[46px] h-[92px] w-[92px]"
      >
        <div className="h-full w-full animate-breathe rounded-full bg-[radial-gradient(circle,rgba(185,132,63,0.40)_0%,rgba(194,163,94,0.20)_42%,rgba(194,163,94,0)_72%)] blur-[3px]" />
      </div>

      {/* comet trail — saffron with a dark edge so it reads on any background */}
      {Array.from({ length: TRAIL }).map((_, i) => {
        const size = 8 - i * 0.9;
        const opacity = (0.55 * (1 - i / TRAIL)).toFixed(2);
        return (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            data-op={opacity}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[99] rounded-full bg-saffron shadow-[0_0_4px_rgba(0,0,0,0.4)]"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              marginLeft: `${-size / 2}px`,
              marginTop: `${-size / 2}px`,
              opacity,
            }}
          />
        );
      })}

      {/* trailing ring — white with a dark outline + glow; grows/gold over links,
          shrinks on click */}
      <div
        ref={ringRef}
        aria-hidden
        data-hover="false"
        data-down="false"
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.35),0_0_16px_rgba(0,0,0,0.35)] transition-[width,height,margin,border-color,background-color] duration-300 ease-divine data-[hover=true]:-ml-8 data-[hover=true]:-mt-8 data-[hover=true]:h-16 data-[hover=true]:w-16 data-[hover=true]:border-saffron data-[hover=true]:bg-saffron/15 data-[down=true]:-ml-4 data-[down=true]:-mt-4 data-[down=true]:h-8 data-[down=true]:w-8"
      />

      {/* precise core dot — saffron core, white ring, dark outer outline */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[6px] -mt-[6px] h-3 w-3 rounded-full bg-saffron shadow-[0_0_0_2px_rgba(255,255,255,0.9),0_0_0_3px_rgba(0,0,0,0.3),0_0_10px_rgba(232,147,58,0.7)]"
      />
    </>
  );
}
