"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { LUXURY_EASE } from "./MotionPrimitives";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  return (
    <motion.main
      key={pathname}
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduce ? 0 : 0.45, ease: LUXURY_EASE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.main>
  );
}
