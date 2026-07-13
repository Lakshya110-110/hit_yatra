import { cn } from "@/lib/cn";

/**
 * A distant Braj skyline — temple shikharas, domes and flags — as a single
 * inline SVG silhouette. Use `tone` to tint it for dawn or dusk, and place it
 * low in a hero/finale with parallax for depth.
 */
export function TempleSilhouette({
  className,
  tone = "#C9A24B",
  opacity = 0.9,
}: {
  className?: string;
  tone?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none absolute bottom-0 left-0 w-full", className)}
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      style={{ opacity }}
    >
      <defs>
        <linearGradient id="templeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone} stopOpacity="0.95" />
          <stop offset="100%" stopColor={tone} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <g fill="url(#templeFill)">
        {/* ground line */}
        <rect x="0" y="288" width="1440" height="40" />
        {/* left temple cluster */}
        <path d="M120 288 V150 q30 -70 60 -110 q30 40 60 110 V288 Z" />
        <circle cx="180" cy="112" r="10" />
        <rect x="176" y="70" width="8" height="34" />
        {/* mid domes */}
        <path d="M360 288 V200 h180 V200 q90 -30 90 -110 q0 80 90 110 V288 Z" />
        <path d="M470 200 a70 70 0 0 1 140 0 Z" />
        <rect x="536" y="70" width="8" height="30" />
        {/* central grand shikhara */}
        <path d="M690 288 V130 q40 -95 80 -150 q40 55 80 150 V288 Z" />
        <circle cx="770" cy="60" r="12" />
        <rect x="766" y="18" width="8" height="42" />
        {/* right dome + spires */}
        <path d="M980 288 V210 a110 60 0 0 1 220 0 V288 Z" />
        <path d="M1240 288 V170 q26 -70 52 -110 q26 40 52 110 V288 Z" />
        <circle cx="1292" cy="112" r="9" />
        <rect x="1288" y="74" width="8" height="30" />
        {/* small foreground huts */}
        <rect x="60" y="250" width="70" height="38" />
        <rect x="1330" y="252" width="70" height="36" />
      </g>
    </svg>
  );
}
