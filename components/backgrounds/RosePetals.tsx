"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RosePetalsProps {
  count?: number;
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  spin: number;
  angle: number;
  sway: number;
  swaySpeed: number;
  opacity: number;
  color: string;
}

const ROSE = ["#E24A6E", "#D6336C", "#F06595", "#C92A5A", "#F783AC", "#B02A4E"];

/**
 * A gentle shower of rose petals — pink/crimson, softly swaying as they fall.
 * Used over the finale's charan so petals rain down onto the guru's feet.
 * Pure canvas, pauses when hidden, disabled under reduced motion.
 */
export function RosePetals({ count = 46, className }: RosePetalsProps) {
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

    const n = window.innerWidth < 768 ? Math.round(count * 0.55) : count;

    const spawn = (initial = false): Petal => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : -30,
      r: 7 + Math.random() * 11,
      speedY: 0.5 + Math.random() * 1.1,
      speedX: -0.3 + Math.random() * 0.6,
      spin: -0.03 + Math.random() * 0.06,
      angle: Math.random() * Math.PI * 2,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.02,
      opacity: 0.55 + Math.random() * 0.4,
      color: ROSE[Math.floor(Math.random() * ROSE.length)],
    });

    const petals: Petal[] = Array.from({ length: n }, () => spawn(true));

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      // rounded rose-petal shape with a soft dip at the top
      const r = p.r;
      ctx.beginPath();
      ctx.moveTo(0, r);
      ctx.bezierCurveTo(r, r * 0.5, r, -r * 0.7, 0, -r * 0.5);
      ctx.bezierCurveTo(-r, -r * 0.7, -r, r * 0.5, 0, r);
      ctx.fill();
      // subtle centre vein highlight
      ctx.globalAlpha = p.opacity * 0.35;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.18, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.sway += p.swaySpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.sway) * 0.8;
        p.angle += p.spin;
        drawPetal(p);
        if (p.y > height + 40) Object.assign(p, spawn());
      }
      if (running) raf = requestAnimationFrame(tick);
    };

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
  }, [count, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
