import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_IMAGES, PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { LuxuryImage } from "@/components/LuxuryImage";
import { EditorialReveal, PhotoReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Découvrez les capsules éditoriales et l'univers visuel de Femmes de Luxe Fashion.",
};

export default function CollectionsPage() {
  const capsules = [
    {
      number: "01",
      title: "Soirée d'Or",
      subtitle: "Silhouettes nocturnes & étoffes précieuses",
      description:
        "Une capsule pensée pour les galas, réceptions privées et moments d'exception. Des coupes longues fluides, des jeux de lumière et des finitions satinées.",
      image: EDITORIAL_IMAGES.collectionNight,
      href: "/boutique?categorie=robes",
      cta: "Explorer les Robes",
      featured: PRODUCTS.filter((p) => p.category === "robes").slice(0, 2),
    },
    {
      number: "02",
      title: "Tailoring Parisien",
      subtitle: "Allure structurée & prestance contemporaine",
      description:
        "Le pouvoir d'une coupe impeccable. Des blazers croisés et tailleurs pantalons dessinés pour accompagner la femme moderne avec assurance et finesse.",
      image: EDITORIAL_IMAGES.collectionTailoring,
      href: "/boutique?categorie=ensembles",
      cta: "Explorer les Ensembles",
      featured: PRODUCTS.filter((p) => p.category === "ensembles").slice(0, 2),
    },
    {
      number: "03",
      title: "Maroquinerie & Éclat",
      subtitle: "Cuirs nobles, souliers sculptés & parures dorées",
      description:
        "Les détails qui signent une silhouette : sacs en cuir pleine fleur à fermoirs dorés, escarpins élancés et bijoux d'inspiration joaillière.",
      image: EDITORIAL_IMAGES.collectionLeather,
      href: "/boutique?categorie=sacs",
      cta: "Explorer la Maroquinerie",
      featured: PRODUCTS.filter(
        (p) => p.category === "sacs" || p.category === "accessoires"
      ).slice(0, 2),
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <EditorialReveal className="border-b border-[#101010]/10 pb-12 mb-16">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Direction Artistique
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#101010]">
            Les Collections
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#554238] font-light max-w-2xl leading-relaxed">
            Chaque collection raconte une facette de la féminité contemporaine,
            entre minimalisme architectural et sophistication lumineuse.
          </p>
        </EditorialReveal>

        <div className="space-y-24 lg:space-y-32">
          {capsules.map((capsule, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <section
                key={capsule.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <PhotoReveal
                  className={`lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={capsule.href}
                    className="group relative block aspect-[4/5] sm:aspect-[16/11] overflow-hidden bg-[#EAEAEA]"
                  >
                    <LuxuryImage
                      src={capsule.image}
                      alt={capsule.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                </PhotoReveal>

                <EditorialReveal
                  delay={0.12}
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
                    Capsule {capsule.number} — {capsule.subtitle}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010]">
                    {capsule.title}
                  </h2>
                  <p className="mt-5 text-sm text-[#554238] font-light leading-relaxed">
                    {capsule.description}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {capsule.featured.map((item) => (
                      <Link
                        key={item.id}
                        href={`/produit/${item.slug}`}
                        className="group block border-b border-[#101010]/15 pb-3"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA] mb-2.5">
                          <LuxuryImage
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="220px"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <p className="font-serif text-base text-[#101010] group-hover:text-[#C6A15B] transition-colors line-clamp-1">
                          {item.name}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link
                      href={capsule.href}
                      className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
                    >
                      {capsule.cta} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </EditorialReveal>
              </section>
            );
          })}
        </div>

        {/* Category Quick Strip */}
        <section className="mt-28 pt-16 border-t border-[#101010]/10">
          <EditorialReveal className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#101010]">
              Accès direct par univers
            </h2>
            <Link
              href="/boutique"
              className="editorial-link text-[11px] uppercase tracking-[0.2em] text-[#101010]"
            >
              Toute la boutique
            </Link>
          </EditorialReveal>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/boutique?categorie=${c.slug}`}
                className="border border-[#101010]/15 p-5 hover:border-[#C6A15B] transition-colors group"
              >
                <p className="font-serif text-xl text-[#101010] group-hover:text-[#C6A15B] transition-colors">
                  {c.name}
                </p>
                <p className="text-[11px] text-[#554238] font-light mt-1 line-clamp-1">
                  {c.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
