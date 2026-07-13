import { cn } from "@/lib/cn";

/**
 * Warm glassmorphic surface used for testimonials, contact and info panels.
 */
export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/50 bg-white/40 p-6 shadow-glass backdrop-blur-xl",
        "supports-[backdrop-filter]:bg-white/30",
        className
      )}
    >
      {children}
    </div>
  );
}
