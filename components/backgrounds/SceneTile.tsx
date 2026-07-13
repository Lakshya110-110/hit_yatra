import { cn } from "@/lib/cn";

/**
 * An animated SVG "scene" used as a beautiful placeholder wherever a real photo
 * will eventually go (Sacred Places cards, Gallery masonry). Keyed by `warmth`
 * (0 dawn → 1 dusk) and an optional `variant` so tiles feel varied, not cloned.
 */
export type SceneVariant = "hill" | "temple" | "river" | "grove";

function palette(warmth: number) {
  // interpolate a warm sky from pale dawn to saffron dusk
  const skyTop = mix("#F6E7B8", "#E8933A", warmth);
  const skyBottom = mix("#FDFBF7", "#C9662B", warmth);
  const land = mix("#C9A24B", "#3A2A1A", 0.35 + warmth * 0.4);
  return { skyTop, skyBottom, land };
}

function mix(a: string, b: string, t: number) {
  const ca = hex(a);
  const cb = hex(b);
  const r = Math.round(ca[0] + (cb[0] - ca[0]) * t);
  const g = Math.round(ca[1] + (cb[1] - ca[1]) * t);
  const bl = Math.round(ca[2] + (cb[2] - ca[2]) * t);
  return `rgb(${r},${g},${bl})`;
}
function hex(h: string): [number, number, number] {
  const n = h.replace("#", "");
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}

export function SceneTile({
  warmth = 0.4,
  variant = "hill",
  className,
}: {
  warmth?: number;
  variant?: SceneVariant;
  className?: string;
}) {
  const { skyTop, skyBottom, land } = palette(warmth);
  const gid = `sky-${variant}-${Math.round(warmth * 100)}`;

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} aria-hidden>
      <svg className="h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>
          <radialGradient id={`${gid}-sun`} cx="50%" cy="30%" r="40%">
            <stop offset="0%" stopColor="#FFF6DE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFF6DE" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#${gid})`} />
        <circle cx="200" cy="90" r="120" fill={`url(#${gid}-sun)`} />
        <circle cx="200" cy="90" r="26" fill="#FFF3D0" opacity="0.85" />

        {variant === "hill" && (
          <>
            <path d="M0 230 Q120 150 240 220 T400 200 V300 H0 Z" fill={land} opacity="0.9" />
            <path d="M0 260 Q160 200 300 250 T400 240 V300 H0 Z" fill={land} />
          </>
        )}
        {variant === "temple" && (
          <>
            <path d="M0 250 H400 V300 H0 Z" fill={land} />
            <path d="M160 250 V150 q40 -70 40 -95 q0 25 40 95 V250 Z" fill={land} />
            <rect x="196" y="46" width="6" height="18" fill={land} />
            <circle cx="199" cy="46" r="7" fill={land} />
          </>
        )}
        {variant === "river" && (
          <>
            <path d="M0 210 Q120 170 240 205 T400 195 V300 H0 Z" fill={land} opacity="0.85" />
            <path d="M0 250 H400 V300 H0 Z" fill="#7FA8C9" opacity="0.55" />
            <path d="M0 268 H400" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" />
          </>
        )}
        {variant === "grove" && (
          <>
            <path d="M0 240 H400 V300 H0 Z" fill={land} />
            {[60, 140, 230, 320].map((x, i) => (
              <g key={i}>
                <rect x={x} y={190} width="6" height="52" fill={land} />
                <circle cx={x + 3} cy={185} r={26 - (i % 2) * 6} fill={land} opacity="0.85" />
              </g>
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
