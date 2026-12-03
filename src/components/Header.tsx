"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Search, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { SearchOverlay } from "./SearchOverlay";
import { LUXURY_EASE } from "./MotionPrimitives";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          "bg-[#FAF8F4]/96 backdrop-blur-md text-[#111111] border-b border-[#111111]/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="lg:hidden p-2 -ml-2 hover:text-[#C6A15B] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Logo */}
          <Link
            href="/"
            className="flex flex-col items-center lg:items-start group"
          >
            <span className="font-serif text-base sm:text-xl tracking-[0.22em] uppercase font-medium whitespace-nowrap">
              {SITE_CONFIG.name}
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase transition-colors text-[#C6A15B]"
            >
              Maison de Mode
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`editorial-link text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "text-[#C6A15B] font-medium"
                      : "hover:text-[#C6A15B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher un article"
              className="p-2 hover:text-[#C6A15B] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contacter sur WhatsApp"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border transition-all duration-300 border-[#111111]/25 text-[#111111] hover:bg-[#111111] hover:text-[#FAF8F4]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[80] bg-[#101010] text-[#FAF8F4] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-sm tracking-[0.25em] uppercase text-[#C6A15B]">
                {SITE_CONFIG.name}
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="p-2 text-[#FAF8F4] hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="my-auto py-8 flex flex-col gap-5">
              {SITE_CONFIG.navigation.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + idx * 0.05,
                      duration: 0.45,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`font-serif text-3xl sm:text-4xl tracking-[0.08em] uppercase block transition-colors ${
                        active
                          ? "text-[#C6A15B]"
                          : "text-[#FAF8F4] hover:text-[#E8DCCB]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-[#FAF8F4]/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A15B]">
                  Service Client Privé
                </p>
                <p className="text-xs text-[#E8DCCB] mt-1">
                  {SITE_CONFIG.whatsapp.display}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C6A15B] text-[#101010] text-xs uppercase tracking-[0.2em] font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                Commander sur WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
