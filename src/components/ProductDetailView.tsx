"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  MessageCircle,
  Share2,
  ZoomIn,
} from "lucide-react";
import { Product } from "@/data/products";
import { buildProductWhatsAppUrl, formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "./LuxuryImage";
import { ProductCard } from "./ProductCard";
import { EditorialReveal, LUXURY_EASE } from "./MotionPrimitives";

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({
  product,
  related,
}: ProductDetailViewProps) {
  const images =
    product.gallery.length > 0 ? product.gallery : [product.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || ""
  );
  const [shareToast, setShareToast] = useState<string | null>(null);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const shareData = {
      title: `${product.name} — Femmes de Luxe Fashion`,
      text: `Découvrez ${product.name} (${formatPriceFCFA(product.price)}) sur Femmes de Luxe Fashion.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        setShareToast("Lien du produit copié dans le presse-papiers.");
        setTimeout(() => setShareToast(null), 3000);
      }
    } catch {
      // User cancelled share or clipboard blocked
    }
  };

  const productUrl =
    typeof window !== "undefined" ? window.location.href : undefined;

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#554238]/70 mb-8 overflow-x-auto whitespace-nowrap"
        >
          <Link href="/" className="hover:text-[#101010] transition-colors">
            Accueil
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link
            href="/boutique"
            className="hover:text-[#101010] transition-colors"
          >
            Boutique
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link
            href={`/boutique?categorie=${product.category}`}
            className="hover:text-[#101010] transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-[#101010]">{product.name}</span>
        </nav>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Photographic Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setZoomed(false);
                    }}
                    aria-label={`Voir la vue ${idx + 1} de ${product.name}`}
                    className={`relative w-20 h-24 sm:w-20 sm:h-28 shrink-0 overflow-hidden bg-[#EAEAEA] border transition-all cursor-pointer ${
                      activeIndex === idx
                        ? "border-[#101010]"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    <LuxuryImage
                      src={img}
                      alt={`${product.name} miniature ${idx + 1}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Photo with animated transition & zoom */}
            <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-[#EAEAEA] group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={images[activeIndex]}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: zoomed ? 1.35 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  onClick={() => setZoomed((z) => !z)}
                  className={`relative w-full h-full ${
                    zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                >
                  <LuxuryImage
                    src={images[activeIndex]}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                onClick={() => setZoomed((z) => !z)}
                aria-label="Zoomer sur l'image"
                className="absolute bottom-4 right-4 bg-[#FAF8F4]/90 backdrop-blur-sm text-[#101010] p-2.5 text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-1.5 hover:bg-[#101010] hover:text-[#FAF8F4] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {zoomed ? "Réduire" : "Zoom"}
                </span>
              </button>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none">
                {product.isNew && (
                  <span className="bg-[#101010] text-[#FAF8F4] text-[10px] uppercase tracking-[0.22em] px-3 py-1">
                    Nouveau
                  </span>
                )}
                {product.discountPercent && (
                  <span className="bg-[#C6A15B] text-[#101010] text-[10px] font-medium uppercase tracking-[0.2em] px-3 py-1">
                    -{product.discountPercent}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-2">
              {product.categoryLabel}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#101010] leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-medium text-[#101010] tracking-wide">
                {formatPriceFCFA(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-base text-[#554238]/60 line-through">
                  {formatPriceFCFA(product.oldPrice)}
                </span>
              )}
            </div>

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#554238]">
              <span className="w-2 h-2 rounded-full bg-[#C6A15B]" />
              <span>Disponibilité : {product.availability}</span>
            </div>

            <p className="mt-6 text-sm text-[#554238] font-light leading-relaxed border-t border-[#101010]/10 pt-6">
              {product.description}
            </p>

            <p className="mt-4 text-xs text-[#554238]/85">
              <span className="uppercase tracking-[0.18em] text-[#101010] font-medium">
                Matière :{" "}
              </span>
              {product.material}
            </p>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mt-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#101010] mb-3">
                  Couleur :{" "}
                  <span className="text-[#554238] font-normal">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        aria-label={`Choisir la couleur ${c.name}`}
                        className={`flex items-center gap-2 px-3.5 py-2 border text-xs transition-colors cursor-pointer ${
                          active
                            ? "border-[#101010] bg-[#E8DCCB]/40"
                            : "border-[#101010]/20 hover:border-[#C6A15B]"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#101010]/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div className="mt-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#101010] mb-3">
                  Tailles disponibles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] px-3.5 py-2.5 text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#101010] text-[#FAF8F4] border-[#101010]"
                            : "border-[#101010]/20 text-[#101010] hover:border-[#C6A15B]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-9 flex flex-col gap-3">
              <a
                href={buildProductWhatsAppUrl({
                  name: product.name,
                  price: product.price,
                  size: selectedSize,
                  color: selectedColor,
                  url: productUrl,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] py-4 px-6 text-[11px] uppercase tracking-[0.24em] font-medium inline-flex items-center justify-center gap-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Commander sur WhatsApp
              </a>

              <button
                onClick={handleShare}
                className="w-full border border-[#101010]/30 text-[#101010] hover:border-[#101010] py-3.5 px-6 text-[11px] uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                Partager ce produit
              </button>

              {shareToast && (
                <div className="flex items-center gap-2 text-xs text-[#554238] bg-[#E8DCCB]/50 px-4 py-2.5 border border-[#C6A15B]/40">
                  <Check className="w-4 h-4 text-[#C6A15B]" />
                  <span>{shareToast}</span>
                </div>
              )}
            </div>

            <p className="mt-6 text-[11px] text-[#554238]/75 font-light leading-relaxed">
              Commande directe sans frais cachés : notre conseillère vous
              répond sur WhatsApp pour confirmer la taille et organiser la
              remise de votre pièce.
            </p>
          </div>
        </div>

        {/* VOUS AIMEREZ AUSSI */}
        <section className="mt-24 pt-16 border-t border-[#101010]/10">
          <EditorialReveal className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-2">
                Suggestions de la Maison
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#101010] uppercase tracking-wide">
                Vous aimerez aussi
              </h2>
            </div>
            <Link
              href="/boutique"
              className="editorial-link text-[11px] uppercase tracking-[0.2em] text-[#101010] hover:text-[#C6A15B]"
            >
              Toute la boutique
            </Link>
          </EditorialReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
