import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  /** Optional animation duration in seconds (default 8s). */
  durationSeconds?: number;
  /** Optional animation delay in seconds to stagger neighboring cards. */
  delaySeconds?: number;
}

/**
 * Pure-CSS subtle rotating border highlight ring.
 * Parent element must be `position: relative` (and ideally `overflow-hidden`).
 * Respects `prefers-reduced-motion: reduce` automatically via globals.css.
 */
export function BorderBeam({
  className,
  durationSeconds = 8,
  delaySeconds = 0,
}: BorderBeamProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("border-beam-ring", className)}
      style={{
        animationDuration: `${durationSeconds}s`,
        animationDelay: `${delaySeconds}s`,
      }}
    />
  );
}
