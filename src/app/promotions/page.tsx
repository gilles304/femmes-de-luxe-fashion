import Link from "next/link";
import { Metadata } from "next";
import { MessageCircle, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { buildProductWhatsAppUrl, formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "@/components/LuxuryImage";
import { EditorialReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Promotions",
  description:
    "Sélections exclusives et offres privilégiées sur Femmes de Luxe Fashion.",
};

export default function PromotionsPage() {
  const promoItems = PRODUCTS.filter((p) => p.oldPrice && p.discountPercent);

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <EditorialReveal className="border-b border-[#101010]/10 pb-10 mb-14">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Offres Privilèges
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101010]">
              Promotions Exclusives
            </h1>
            <p className="text-sm text-[#554238] font-light max-w-md">
              Une sélection de pièces iconiques proposées à tarifs privilégiés,
              dans la limite des stocks disponibles.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {promoItems.map((product, idx) => (
            <EditorialReveal
              key={product.id}
              delay={Math.min((idx % 3) * 0.08, 0.25)}
              className="group flex flex-col border border-[#101010]/10 bg-[#FAF8F4]"
            >
              <Link
                href={`/produit/${product.slug}`}
                className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA] block"
              >
                <LuxuryImage
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-[#C6A15B] text-[#101010] text-[10px] font-medium uppercase tracking-[0.22em] px-3 py-1">
                  -{product.discountPercent}%
                </span>
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A15B] mb-1">
                  {product.categoryLabel}
                </p>
                <Link
                  href={`/produit/${product.slug}`}
                  className="font-serif text-2xl font-light text-[#101010] group-hover:text-[#C6A15B] transition-colors"
                >
                  {product.name}
                </Link>
                <p className="mt-2 text-xs text-[#554238] font-light leading-relaxed line-clamp-2">
                  {product.shortDescription}
                </p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-lg font-medium text-[#101010]">
                    {formatPriceFCFA(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm text-[#554238]/55 line-through">
                      {formatPriceFCFA(product.oldPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#101010]/10 flex items-center gap-3">
                  <a
                    href={buildProductWhatsAppUrl({
                      name: product.name,
                      price: product.price,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] py-3 px-4 text-[10px] uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Commander
                  </a>
                  <Link
                    href={`/produit/${product.slug}`}
                    className="border border-[#101010]/25 text-[#101010] hover:border-[#101010] py-3 px-4 text-[10px] uppercase tracking-[0.2em] inline-flex items-center gap-1.5 transition-colors"
                  >
                    Fiche <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
