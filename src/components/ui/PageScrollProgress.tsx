"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Subtle 2px antique-gold/forest-green reading progress indicator
 * mounted along the bottom border of the sticky header.
 */
export function PageScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-forest via-gold to-[#c8a363]"
    />
  );
}
