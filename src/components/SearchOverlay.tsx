"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "./LuxuryImage";
import { LUXURY_EASE } from "./MotionPrimitives";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[90] bg-[#101010]/85 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Recherche de produits"
        >
          <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 pt-8 pb-6 flex items-center justify-between border-b border-[#FAF8F4]/15">
            <div className="flex items-center gap-4 flex-1">
              <Search className="w-5 h-5 text-[#C6A15B] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une robe, un tailleur, un sac, un accessoire..."
                className="w-full bg-transparent text-[#FAF8F4] placeholder-[#FAF8F4]/45 text-base sm:text-xl font-light focus:outline-none tracking-wide"
              />
            </div>
            <button
              onClick={handleClose}
              aria-label="Fermer la recherche"
              className="p-2 text-[#FAF8F4]/80 hover:text-[#C6A15B] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 overflow-y-auto flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#E8DCCB]/70">
                {query.trim()
                  ? `${results.length} résultat${results.length > 1 ? "s" : ""}`
                  : "Suggestions de la Maison"}
              </p>
              <Link
                href="/boutique"
                onClick={handleClose}
                className="text-xs uppercase tracking-[0.2em] text-[#C6A15B] hover:text-[#FAF8F4] transition-colors inline-flex items-center gap-2"
              >
                Tout voir <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {results.length === 0 ? (
              <div className="py-16 text-center text-[#FAF8F4]/70">
                <p className="font-serif text-2xl mb-2">
                  Aucune pièce ne correspond à « {query} »
                </p>
                <p className="text-sm font-light">
                  Essayez « Robe », « Tailleur », « Cuir », « Or » ou explorez
                  toute la boutique.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6">
                {results.slice(0, 12).map((product) => (
                  <Link
                    key={product.id}
                    href={`/produit/${product.slug}`}
                    onClick={handleClose}
                    className="group block"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#181818] mb-3">
                      <LuxuryImage
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 180px"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] mb-1">
                      {product.categoryLabel}
                    </p>
                    <h3 className="text-xs sm:text-sm text-[#FAF8F4] font-normal line-clamp-1 group-hover:text-[#E8DCCB] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#E8DCCB]/80 mt-1">
                      {formatPriceFCFA(product.price)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
