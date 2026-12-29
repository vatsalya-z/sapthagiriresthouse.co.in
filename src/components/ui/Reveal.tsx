"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  depth3D?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  className,
  y = 12,
  depth3D = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={
        depth3D
          ? {
              opacity: 0,
              y,
              rotateX: 5,
              scale: 0.985,
              transformPerspective: 1000,
            }
          : { opacity: 0, y }
      }
      whileInView={
        depth3D
          ? { opacity: 1, y: 0, rotateX: 0, scale: 1 }
          : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      style={depth3D ? { transformOrigin: "50% 100%" } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
