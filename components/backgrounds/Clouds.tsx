import { cn } from "@/lib/cn";

/**
 * Slow-drifting soft clouds rendered as blurred SVG ellipses.
 * Parallax-friendly: place inside a container and let the parent translate it.
 */
export function Clouds({ className, opacity = 0.5 }: { className?: string; opacity?: number }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="cloudBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>
        <g fill="#FFFFFF" opacity={opacity} filter="url(#cloudBlur)">
          <g className="animate-[floatY_18s_ease-in-out_infinite]">
            <ellipse cx="220" cy="130" rx="180" ry="52" />
            <ellipse cx="340" cy="150" rx="140" ry="44" />
          </g>
          <g className="animate-[floatY_26s_ease-in-out_infinite]" style={{ animationDelay: "-8s" }}>
            <ellipse cx="900" cy="90" rx="210" ry="56" />
            <ellipse cx="1040" cy="120" rx="150" ry="46" />
          </g>
        </g>
      </svg>
    </div>
  );
}
