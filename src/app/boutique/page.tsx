"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, CategorySlug } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { EditorialReveal } from "@/components/MotionPrimitives";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

function BoutiqueContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const catParam = searchParams.get("categorie") as CategorySlug | null;
  const selectedCategory: CategorySlug | "all" =
    catParam && CATEGORIES.some((c) => c.slug === catParam) ? catParam : "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyPromo, setOnlyPromo] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const setSelectedCategory = (cat: CategorySlug | "all") => {
    if (cat === "all") {
      router.replace("/boutique", { scroll: false });
    } else {
      router.replace(`/boutique?categorie=${cat}`, { scroll: false });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }
      if (onlyNew && !p.isNew) return false;
      if (onlyPromo && !p.discountPercent) return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "newest") {
      return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    }
    return list;
  }, [selectedCategory, searchQuery, onlyNew, onlyPromo, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setOnlyNew(false);
    setOnlyPromo(false);
    setSortBy("featured");
  };

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <EditorialReveal className="border-b border-[#101010]/10 pb-10 mb-10">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Catalogue de la Maison
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#101010]">
              Collection
            </h1>
            <p className="text-sm text-[#554238] font-light max-w-md">
              Explorez nos créations par catégorie, recherchez une pièce précise
              et commandez en un instant sur WhatsApp.
            </p>
          </div>
        </EditorialReveal>

        {/* Filter & Search Bar */}
        <div className="space-y-6 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#554238]/60 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un article, une matière..."
                className="w-full bg-[#FAF8F4] border border-[#101010]/20 focus:border-[#C6A15B] pl-11 pr-10 py-3 text-xs sm:text-sm text-[#101010] placeholder-[#554238]/50 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#554238]/60 hover:text-[#101010] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Toggles & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setOnlyNew((v) => !v)}
                className={`px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  onlyNew
                    ? "bg-[#101010] text-[#FAF8F4] border-[#101010]"
                    : "border-[#101010]/20 text-[#101010] hover:border-[#C6A15B]"
                }`}
              >
                Nouveautés
              </button>

              <button
                onClick={() => setOnlyPromo((v) => !v)}
                className={`px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  onlyPromo
                    ? "bg-[#C6A15B] text-[#101010] border-[#C6A15B] font-medium"
                    : "border-[#101010]/20 text-[#101010] hover:border-[#C6A15B]"
                }`}
              >
                Promotions
              </button>

              <div className="flex items-center gap-2 border border-[#101010]/20 px-3 py-2 bg-[#FAF8F4]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C6A15B]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Trier les produits"
                  className="bg-transparent text-[11px] uppercase tracking-[0.15em] text-[#101010] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sélection</option>
                  <option value="newest">Nouveautés d&apos;abord</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2 text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#101010] text-[#FAF8F4]"
                  : "bg-[#EAEAEA]/60 text-[#101010] hover:bg-[#E8DCCB]"
              }`}
            >
              Toutes ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-5 py-2 text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#101010] text-[#FAF8F4]"
                      : "bg-[#EAEAEA]/60 text-[#101010] hover:bg-[#E8DCCB]"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs text-[#554238]">
          <p>
            {filteredProducts.length} pièce
            {filteredProducts.length > 1 ? "s" : ""} affichée
            {filteredProducts.length > 1 ? "s" : ""}
          </p>
          {(selectedCategory !== "all" ||
            searchQuery ||
            onlyNew ||
            onlyPromo) && (
            <button
              onClick={resetFilters}
              className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] hover:text-[#101010] transition-colors cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        {/* Product Grid: 4 columns desktop, 2 columns mobile */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#101010]/10 bg-[#FAF8F4]">
            <p className="font-serif text-3xl text-[#101010] mb-3">
              Aucun article ne correspond à votre sélection
            </p>
            <p className="text-sm text-[#554238] font-light mb-6">
              Modifiez vos filtres ou réinitialisez la recherche pour découvrir
              l&apos;ensemble de la collection.
            </p>
            <button
              onClick={resetFilters}
              className="bg-[#101010] text-[#FAF8F4] px-7 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A15B] hover:text-[#101010] transition-colors cursor-pointer"
            >
              Afficher toute la boutique
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-12">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BoutiquePage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-20 text-center text-sm text-[#554238]">
          Chargement de la boutique...
        </div>
      }
    >
      <BoutiqueContent />
    </Suspense>
  );
}
