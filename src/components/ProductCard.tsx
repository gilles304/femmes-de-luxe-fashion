"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Product } from "@/data/products";
import { buildProductWhatsAppUrl, formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "./LuxuryImage";
import { LUXURY_EASE } from "./MotionPrimitives";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.65,
        delay: Math.min((index % 4) * 0.08, 0.3),
        ease: LUXURY_EASE,
      }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA]">
        <Link
          href={`/produit/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`Voir ${product.name}`}
        >
          <LuxuryImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-[#101010]/0 group-hover:bg-[#101010]/15 transition-colors duration-500" />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="bg-[#101010] text-[#FAF8F4] text-[9px] uppercase tracking-[0.22em] px-2.5 py-1">
              Nouveau
            </span>
          )}
          {product.discountPercent && (
            <span className="bg-[#C6A15B] text-[#101010] text-[9px] font-medium uppercase tracking-[0.2em] px-2.5 py-1">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Desktop hover actions / Subtle mobile touch access */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2 opacity-100 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300">
          <Link
            href={`/produit/${product.slug}`}
            className="flex-1 bg-[#FAF8F4]/95 backdrop-blur-sm text-[#101010] hover:bg-[#101010] hover:text-[#FAF8F4] text-[10px] uppercase tracking-[0.18em] py-2.5 px-3 text-center transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <span>Voir le produit</span>
            <ArrowUpRight className="w-3 h-3 hidden sm:inline" />
          </Link>
          <a
            href={buildProductWhatsAppUrl({
              name: product.name,
              price: product.price,
            })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Commander ${product.name} sur WhatsApp`}
            className="bg-[#101010]/90 text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] p-2.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-4 flex flex-col flex-1">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#554238]/75 mb-1">
          {product.categoryLabel}
        </p>
        <Link
          href={`/produit/${product.slug}`}
          className="font-serif text-base sm:text-lg text-[#101010] group-hover:text-[#C6A15B] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>
        <div className="mt-1.5 flex items-baseline gap-2.5 flex-wrap">
          <span className="text-xs sm:text-sm font-medium tracking-wide text-[#101010]">
            {formatPriceFCFA(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-[11px] text-[#554238]/60 line-through">
              {formatPriceFCFA(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
