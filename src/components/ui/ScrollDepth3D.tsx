"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollDepth3DProps {
  children: ReactNode;
  className?: string;
  variant?: "photo" | "floating-strip";
}

/**
 * Scroll-linked 3D depth effect running smoothly on BOTH desktop and mobile.
 * - `photo`: gentle rotateX + vertical parallax with subtle scale buffer.
 * - `floating-strip`: crisp 3D entrance + gentle scroll lift for the hero info strip.
 */
export function ScrollDepth3D({
  children,
  className,
  variant = "photo",
}: ScrollDepth3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset:
      variant === "floating-strip"
        ? ["start end", "end start"]
        : ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.35,
  });

  const photoRotateX = useTransform(smoothProgress, [0, 0.5, 1], [5, 0, -3.5]);
  const photoY = useTransform(smoothProgress, [0, 1], [14, -14]);
  const photoScale = useTransform(smoothProgress, [0, 0.5, 1], [1.03, 1, 1.02]);

  const stripY = useTransform(smoothProgress, [0, 1], [6, -10]);
  const stripRotateX = useTransform(smoothProgress, [0, 0.5, 1], [3.5, 0, -2]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (variant === "floating-strip") {
    return (
      <div
        ref={containerRef}
        className={cn("perspective-1100", className)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, rotateX: 9, transformPerspective: 1100 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.62, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            y: stripY,
            rotateX: stripRotateX,
            transformStyle: "preserve-3d",
            transformOrigin: "50% 0%",
          }}
          className="will-change-transform"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("perspective-1100", className)}
    >
      <motion.div
        style={{
          rotateX: photoRotateX,
          y: photoY,
          scale: photoScale,
          transformStyle: "preserve-3d",
          transformOrigin: "50% 50%",
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
