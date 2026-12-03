import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Calendar } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "@/components/LuxuryImage";
import { EditorialReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Nouveautés",
  description:
    "Découvrez les dernières pièces arrivées chez Femmes de Luxe Fashion.",
};

export default function NouveautesPage() {
  const newItems = PRODUCTS.filter((p) => p.isNew);

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <EditorialReveal className="border-b border-[#101010]/10 pb-10 mb-14">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Arrivages de la Saison
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101010]">
              Nouveautés
            </h1>
            <p className="text-sm text-[#554238] font-light max-w-md">
              Les dernières créations sélectionnées par la Maison, disponibles
              dès maintenant pour sublimer votre garde-robe.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {newItems.map((product, idx) => (
            <EditorialReveal
              key={product.id}
              delay={Math.min((idx % 3) * 0.08, 0.25)}
              className="group flex flex-col border-b border-[#101010]/10 pb-8"
            >
              <Link
                href={`/produit/${product.slug}`}
                className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA] mb-5 block"
              >
                <LuxuryImage
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-[#101010] text-[#FAF8F4] text-[9px] uppercase tracking-[0.22em] px-3 py-1">
                  Nouveau
                </span>
              </Link>

              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#554238]/75 mb-2">
                <span className="text-[#C6A15B]">{product.categoryLabel}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" />
                  Ajouté : {product.addedAt}
                </span>
              </div>

              <Link
                href={`/produit/${product.slug}`}
                className="font-serif text-2xl font-light text-[#101010] group-hover:text-[#C6A15B] transition-colors"
              >
                {product.name}
              </Link>

              <p className="mt-2 text-sm text-[#554238] font-light leading-relaxed line-clamp-2">
                {product.shortDescription}
              </p>

              <div className="mt-5 pt-4 flex items-center justify-between">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-base font-medium text-[#101010]">
                    {formatPriceFCFA(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-xs text-[#554238]/55 line-through">
                      {formatPriceFCFA(product.oldPrice)}
                    </span>
                  )}
                </div>

                <Link
                  href={`/produit/${product.slug}`}
                  className="text-[11px] uppercase tracking-[0.2em] text-[#101010] hover:text-[#C6A15B] inline-flex items-center gap-1.5 transition-colors"
                >
                  Découvrir <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
