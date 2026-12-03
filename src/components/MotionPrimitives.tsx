"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: EditorialRevealProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduce ? 0 : 0.8,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PhotoRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function PhotoReveal({
  children,
  delay = 0,
  className = "",
}: PhotoRevealProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduce
          ? { opacity: 1 }
          : { opacity: 0, scale: 1.04 }
      }
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduce ? 0 : 1,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
