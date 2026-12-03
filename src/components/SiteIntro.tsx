"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { LUXURY_EASE } from "./MotionPrimitives";

export function SiteIntro() {
  const [visible, setVisible] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (shouldReduce) return;
    try {
      const seen = sessionStorage.getItem("fdl_intro_seen");
      if (!seen) {
        sessionStorage.setItem("fdl_intro_seen", "1");
        const startTimer = setTimeout(() => setVisible(true), 0);
        const endTimer = setTimeout(() => setVisible(false), 1550);
        return () => {
          clearTimeout(startTimer);
          clearTimeout(endTimer);
        };
      }
    } catch {
      // Ignore storage access errors
    }
  }, [shouldReduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-intro"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101010] text-[#FAF8F4] cursor-pointer select-none px-6"
          aria-label="Introduction Femmes de Luxe Fashion"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="text-center"
          >
            <p className="text-[10px] sm:text-xs tracking-[0.42em] uppercase text-[#C6A15B] mb-4">
              Maison de Mode Féminine
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-[0.18em] uppercase">
              {SITE_CONFIG.name}
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: LUXURY_EASE }}
              className="mx-auto mt-6 h-[1px] w-32 bg-[#C6A15B] origin-center"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-4 text-[11px] tracking-[0.3em] uppercase text-[#E8DCCB]"
            >
              {SITE_CONFIG.tagline}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
