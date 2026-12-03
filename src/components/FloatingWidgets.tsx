"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Retour en haut de page"
            className="w-11 h-11 rounded-full bg-[#FAF8F4]/95 backdrop-blur-md border border-[#101010]/20 text-[#101010] hover:bg-[#101010] hover:text-[#FAF8F4] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter sur WhatsApp"
        className="group flex items-center gap-2.5 bg-[#101010] text-[#FAF8F4] border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#101010] rounded-full px-4 py-3 transition-all duration-300"
      >
        <MessageCircle className="w-4 h-4 text-[#C6A15B] group-hover:text-[#101010] transition-colors" />
        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] font-medium">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
