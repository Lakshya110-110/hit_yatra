"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface PetalsProps {
  /** number of petals; scales down automatically on small screens */
  count?: number;
  className?: string;
  color?: string;
}

interface Petal {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  spin: number;
  angle: number;
  opacity: number;
}

/**
 * Lightweight canvas of drifting flower petals. Zero dependencies, GPU-friendly,
 * pauses when the tab is hidden, and disables itself under reduced-motion.
 */
export function Petals({ count = 26, className, color = "#E8933A" }: PetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let raf = 0;
    let running = true;

    const n = window.innerWidth < 768 ? Math.round(count * 0.5) : count;
    const petals: Petal[] = Array.from({ length: n }, () => spawn(true));

    function spawn(initial = false): Petal {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -20,
        r: 6 + Math.random() * 10,
        speedY: 0.3 + Math.random() * 0.7,
        speedX: -0.3 + Math.random() * 0.6,
        spin: -0.02 + Math.random() * 0.04,
        angle: Math.random() * Math.PI * 2,
        opacity: 0.25 + Math.random() * 0.4,
      };
    }

    function drawPetal(p: Petal) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      // simple almond petal shape
      ctx.moveTo(0, -p.r);
      ctx.quadraticCurveTo(p.r * 0.7, 0, 0, p.r);
      ctx.quadraticCurveTo(-p.r * 0.7, 0, 0, -p.r);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.4;
        p.angle += p.spin;
        drawPetal(p);
        if (p.y > height + 30) Object.assign(p, spawn());
      }
      if (running) raf = requestAnimationFrame(tick);
    }

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count, color, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
