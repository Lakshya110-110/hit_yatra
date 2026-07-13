import { cn } from "@/lib/cn";

/**
 * God-rays descending from above. Pure SVG + CSS blend, no images.
 * Sits in "screen" blend mode so it reads as light, not paint.
 */
export function LightRays({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen", className)}
    >
      <svg
        className="absolute left-1/2 top-[-20%] h-[140%] w-[120%] -translate-x-1/2 opacity-60"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6E7B8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#F6E7B8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="origin-top animate-[breathe_9s_ease-in-out_infinite]">
          {[...Array(9)].map((_, i) => {
            const x = 120 + i * 70;
            return (
              <polygon
                key={i}
                points={`400,-40 ${x - 26},600 ${x + 26},600`}
                fill="url(#ray)"
                opacity={0.35 + (i % 3) * 0.15}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
