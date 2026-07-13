import { cn } from "@/lib/cn";

/**
 * Layered drifting fog/mist. Two soft radial blobs slide horizontally at
 * different speeds to create a slow, breathing haze near the horizon.
 */
export function Fog({ className, tone = "#FDFBF7" }: { className?: string; tone?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute bottom-0 left-[-20%] h-1/2 w-[140%] animate-[floatY_14s_ease-in-out_infinite] blur-2xl"
        style={{
          background: `radial-gradient(60% 100% at 50% 100%, ${tone}cc 0%, ${tone}00 70%)`,
        }}
      />
      <div
        className="absolute bottom-0 right-[-20%] h-2/5 w-[130%] animate-[floatY_20s_ease-in-out_infinite] blur-3xl"
        style={{
          background: `radial-gradient(60% 100% at 50% 100%, ${tone}aa 0%, ${tone}00 72%)`,
          animationDelay: "-6s",
        }}
      />
    </div>
  );
}
