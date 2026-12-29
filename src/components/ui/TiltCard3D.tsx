"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum 3D tilt angle in degrees (default 5.5). */
  maxTilt?: number;
  /** Whether to display a soft warm specular sheen following the pointer/tap. */
  sheen?: boolean;
  sheenTone?: "gold" | "ivory";
  /** Subtle upward hover lift in px (default -4). */
  liftY?: number;
}

/**
 * GPU-accelerated 3D tilt card built on Framer Motion springs.
 * - Desktop: Smooth cursor-tracking rotateX/rotateY + radial specular sheen + gentle lift.
 * - Mobile/Touch: Tactile 3D tap press (scale + subtle rotateX) + sheen flash on touch.
 * - Accessibility: Degrades cleanly to a static wrapper under prefers-reduced-motion.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 5.5,
  sheen = true,
  sheenTone = "gold",
  liftY = -4,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const sheenOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothSheenOpacity = useSpring(sheenOpacity, {
    stiffness: 180,
    damping: 26,
  });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const sheenColor =
    sheenTone === "ivory"
      ? "rgba(248, 246, 240, 0.2)"
      : "rgba(173, 137, 80, 0.17)";

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${sheenX} ${sheenY}, ${sheenColor}, transparent 72%)`;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    updatePointer(event);
    sheenOpacity.set(1);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    updatePointer(event);
    sheenOpacity.set(event.pointerType === "mouse" ? 1 : 0.85);
  };

  const handlePointerReset = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    sheenOpacity.set(0);
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerReset}
      onPointerLeave={handlePointerReset}
      onPointerCancel={handlePointerReset}
      className={cn("perspective-1100", className)}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ y: liftY }}
        whileTap={{ scale: 0.985, rotateX: 2.2 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full rounded-[inherit] will-change-transform"
      >
        {children}
        {sheen && (
          <motion.span
            aria-hidden="true"
            style={{
              background: sheenBackground,
              opacity: smoothSheenOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-10 rounded-xl"
          />
        )}
      </motion.div>
    </div>
  );
}
