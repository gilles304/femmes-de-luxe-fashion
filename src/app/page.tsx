"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Camera,
  MessageCircle,
  Sparkles,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import {
  EDITORIAL_IMAGES,
  INSTAGRAM_GALLERY,
  PRODUCTS,
} from "@/data/products";
import { SITE_CONFIG, buildWhatsAppUrl, formatPriceFCFA } from "@/config/site";
import { LuxuryImage } from "@/components/LuxuryImage";
import { ProductCard } from "@/components/ProductCard";
import {
  EditorialReveal,
  LUXURY_EASE,
  PhotoReveal,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const [heroIndex, setHeroIndex] = useState(0);

  const heroSlides = [
    {
      src: "/hero-campagne.png",
      alt: "Campagne Femmes de Luxe Fashion",
      position: "object-center",
    },
    {
      src: "https://images.pexels.com/photos/41345692/pexels-photo-41345692.jpeg?auto=compress&cs=tinysrgb&w=1600",
      alt: "Femme en robe de soirée élégante",
      position: "object-top",
    },
    {
      src: "https://images.pexels.com/photos/33401602/pexels-photo-33401602.jpeg?auto=compress&cs=tinysrgb&w=1600",
      alt: "Silhouette féminine en tailleur contemporain",
      position: "object-top",
    },
    {
      src: "https://images.pexels.com/photos/32263994/pexels-photo-32263994.jpeg?auto=compress&cs=tinysrgb&w=1600",
      alt: "Collection lumineuse et raffinée",
      position: "object-center",
    },
  ];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [heroSlides.length]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 6);
  const coupsDeCoeur = PRODUCTS.filter((p) => p.isCoupDeCoeur).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden flex items-end pb-16 sm:pb-24 lg:pb-28 bg-[#101010]"
      >
        <motion.div
          style={shouldReduce ? undefined : { y: heroY, scale: heroScale }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0">
            <LuxuryImage
              key={heroSlides[heroIndex].src}
              src={heroSlides[heroIndex].src}
              alt={heroSlides[heroIndex].alt}
              fill
              priority={heroIndex === 0}
              sizes="100vw"
              className={`object-cover ${heroSlides[heroIndex].position}`}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/88 via-[#101010]/35 to-[#101010]/30" />
        </motion.div>

        <div
          className="absolute z-20 right-5 sm:right-8 bottom-5 sm:bottom-8 flex items-center gap-2"
          aria-label={`Photographie ${heroIndex + 1} sur ${heroSlides.length}`}
        >
          {heroSlides.map((slide, index) => (
            <span
              key={slide.src}
              className="relative block h-px w-7 sm:w-10 overflow-hidden bg-[#FAF8F4]/35"
            >
              {index === heroIndex && !shouldReduce && (
                <motion.span
                  key={heroIndex}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 4.5, ease: "linear" }}
                  className="absolute inset-0 origin-left bg-[#C6A15B]"
                />
              )}
              {index === heroIndex && shouldReduce && (
                <span className="absolute inset-0 bg-[#C6A15B]" />
              )}
            </span>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.38em] text-[#C6A15B] mb-4">
              {SITE_CONFIG.name} — Collection 2026
            </p>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#FAF8F4] tracking-[0.06em] leading-[1.06]">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[#E8DCCB]/90 font-light leading-relaxed max-w-xl">
              {SITE_CONFIG.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/boutique"
                className="group relative overflow-hidden bg-[#FAF8F4] text-[#101010] px-7 py-4 text-[11px] uppercase tracking-[0.22em] font-medium inline-flex items-center gap-3 transition-colors hover:bg-[#C6A15B]"
              >
                <span>Découvrir nos collections</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION CATÉGORIES */}
      <section className="py-20 lg:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
                Univers de la Maison
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010] tracking-wide">
                Nos Catégories
              </h2>
            </div>
            <p className="text-sm text-[#554238] font-light max-w-md leading-relaxed">
              Chaque catégorie incarne un vestiaire féminin d&apos;exception,
              pensé dans les moindres détails.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={shouldReduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={idx === 0 ? "col-span-2 sm:col-span-1" : ""}
              >
                <Link
                  href={`/boutique?categorie=${cat.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-[#EAEAEA]"
                >
                  <LuxuryImage
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/75 via-[#101010]/15 to-transparent group-hover:from-[#101010]/85 transition-colors duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF8F4]">
                    <p className="text-[9px] uppercase tracking-[0.28em] text-[#E8DCCB]/85 mb-1">
                      {cat.countLabel}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-wider uppercase group-hover:text-[#C6A15B] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SECTION NOUVEAUTÉS (6 produits) */}
      <section className="py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#101010]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 lg:mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
                Arrivages Récents
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010] tracking-wide">
                Nouveautés
              </h2>
            </div>
            <Link
              href="/nouveautes"
              className="editorial-link text-[11px] uppercase tracking-[0.22em] text-[#101010] hover:text-[#C6A15B] inline-flex items-center gap-2 self-start sm:self-auto"
            >
              Voir toutes les nouveautés <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </EditorialReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8 lg:gap-y-14">
            {newArrivals.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION COUPS DE CŒUR / ÉDITORIAL ASYMÉTRIQUE */}
      <section className="py-20 lg:py-28 bg-[#E8DCCB]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
              Sélection de la Directrice Artistique
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010]">
              L&apos;Art de se Distinguer
            </h2>
            <p className="mt-4 text-sm text-[#554238] font-light leading-relaxed">
              Une narration visuelle où chaque pièce dialogue avec la lumière,
              la coupe et la noblesse des matières.
            </p>
          </EditorialReveal>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <PhotoReveal className="lg:col-span-7">
              <Link
                href={`/produit/${coupsDeCoeur[0].slug}`}
                className="group relative block aspect-[4/5] sm:aspect-[16/11] overflow-hidden bg-[#EAEAEA]"
              >
                <LuxuryImage
                  src={EDITORIAL_IMAGES.collectionNight}
                  alt="Collection Soirée — Femmes de Luxe Fashion"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </Link>
            </PhotoReveal>

            <EditorialReveal delay={0.15} className="lg:col-span-5 lg:pl-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
                01 — Silhouette du Soir
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#101010] leading-tight">
                {coupsDeCoeur[0].name}
              </h3>
              <p className="mt-4 text-sm text-[#554238] font-light leading-relaxed">
                {coupsDeCoeur[0].description}
              </p>
              <p className="mt-5 text-base font-medium text-[#101010]">
                {formatPriceFCFA(coupsDeCoeur[0].price)}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href={`/produit/${coupsDeCoeur[0].slug}`}
                  className="bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
                >
                  Découvrir la pièce
                </Link>
                <Link
                  href="/collections"
                  className="border border-[#101010]/30 text-[#101010] hover:border-[#101010] px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
                >
                  Les collections
                </Link>
              </div>
            </EditorialReveal>
          </div>

          {/* Second Editorial Row (Reversed) */}
          <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <EditorialReveal
              delay={0.1}
              className="lg:col-span-5 order-2 lg:order-1 lg:pr-6"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
                02 — Tailoring &amp; Maroquinerie
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#101010] leading-tight">
                L&apos;Allure Architecturale
              </h3>
              <p className="mt-4 text-sm text-[#554238] font-light leading-relaxed">
                Des blazers impeccablement coupés associés à une maroquinerie
                en cuir pleine fleur pour affirmer votre présence à chaque
                instant.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {coupsDeCoeur.slice(1, 3).map((item) => (
                  <Link
                    key={item.id}
                    href={`/produit/${item.slug}`}
                    className="group block border-b border-[#101010]/15 pb-3"
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                      {item.categoryLabel}
                    </p>
                    <p className="font-serif text-lg text-[#101010] group-hover:text-[#C6A15B] transition-colors line-clamp-1 mt-0.5">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#554238] mt-1">
                      {formatPriceFCFA(item.price)}
                    </p>
                  </Link>
                ))}
              </div>
            </EditorialReveal>

            <PhotoReveal className="lg:col-span-7 order-1 lg:order-2">
              <Link
                href="/boutique?categorie=ensembles"
                className="group relative block aspect-[4/5] sm:aspect-[16/11] overflow-hidden bg-[#EAEAEA]"
              >
                <LuxuryImage
                  src={EDITORIAL_IMAGES.collectionTailoring}
                  alt="Tailoring Contemporain — Femmes de Luxe Fashion"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </Link>
            </PhotoReveal>
          </div>
        </div>
      </section>

      {/* 5. SECTION PROMOTION BANNER */}
      <section className="relative py-28 lg:py-36 overflow-hidden bg-[#101010] text-[#FAF8F4]">
        <div className="absolute inset-0 opacity-45">
          <LuxuryImage
            src={EDITORIAL_IMAGES.promoBanner}
            alt="Sélections exclusives Femmes de Luxe Fashion"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-[#101010]/65 to-[#101010]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.38em] text-[#C6A15B] mb-4">
              Privilèges de Saison
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-wide leading-tight">
              VOTRE STYLE, NOS SÉLECTIONS EXCLUSIVES
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#E8DCCB]/85 font-light max-w-lg leading-relaxed">
              Profitez d&apos;offres privilégiées sur une sélection raffinée de
              robes, tailleurs, sacs et souliers d&apos;exception.
            </p>
            <div className="mt-8">
              <Link
                href="/promotions"
                className="inline-flex items-center gap-3 bg-[#C6A15B] text-[#101010] hover:bg-[#FAF8F4] px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
              >
                Découvrir les offres <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 6. SECTION POURQUOI NOUS CHOISIR */}
      <section className="py-20 lg:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="text-center max-w-xl mx-auto mb-14 lg:mb-16">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
              L&apos;Expérience de la Maison
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010]">
              Pourquoi Nous Choisir
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Sparkles,
                title: "Une sélection soigneusement choisie",
                desc: "Chaque pièce est retenue pour la justesse de sa coupe, la noblesse de ses matières et son allure intemporelle.",
              },
              {
                icon: ShoppingBag,
                title: "Une expérience d'achat simplifiée",
                desc: "Parcourez nos collections par catégorie, comparez les détails et partagez vos coups de cœur en un geste.",
              },
              {
                icon: ShieldCheck,
                title: "Une commande rapide par WhatsApp",
                desc: "Échangez directement avec notre équipe dédiée pour vérifier la disponibilité et finaliser votre commande sur mesure.",
              },
            ].map((item, idx) => (
              <EditorialReveal
                key={item.title}
                delay={idx * 0.1}
                className="border border-[#101010]/10 p-8 sm:p-10 bg-[#FAF8F4] hover:border-[#C6A15B]/60 transition-colors"
              >
                <item.icon className="w-6 h-6 text-[#C6A15B] mb-6 stroke-[1.5]" />
                <h3 className="font-serif text-2xl font-light text-[#101010] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#554238] font-light leading-relaxed">
                  {item.desc}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SECTION INSTAGRAM (6 photographies) */}
      <section className="py-20 lg:py-24 bg-[#E8DCCB]/25 border-t border-[#101010]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <EditorialReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-2">
                @femmesdeluxefashion
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#101010]">
                Instantanés d&apos;Élégance
              </h2>
            </div>
            <a
              href={SITE_CONFIG.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#101010] hover:text-[#C6A15B] transition-colors"
            >
              <Camera className="w-4 h-4" />
              Suivre sur Instagram
            </a>
          </EditorialReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {INSTAGRAM_GALLERY.map((post, idx) => (
              <motion.a
                key={post.id}
                href={SITE_CONFIG.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: LUXURY_EASE }}
                className="group relative aspect-[3/4] overflow-hidden bg-[#EAEAEA]"
              >
                <LuxuryImage
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#101010]/0 group-hover:bg-[#101010]/35 transition-colors duration-300 flex items-end p-3">
                  <span className="text-[10px] text-[#FAF8F4] opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                    {post.caption}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SECTION CONTACT CTA */}
      <section className="py-20 lg:py-28 bg-[#FAF8F4]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <EditorialReveal>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-4">
              Accompagnement Personnalisé
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#101010] leading-snug">
              Une question sur un article ? Notre équipe est disponible pour
              vous accompagner.
            </h2>
            <p className="mt-4 text-sm text-[#554238] font-light">
              Conseils de taille, disponibilité immédiate ou commande privée
              directement sur WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#101010] text-[#FAF8F4] hover:bg-[#C6A15B] hover:text-[#101010] px-8 py-4 text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Discuter sur WhatsApp ({SITE_CONFIG.whatsapp.rawDisplay})
              </a>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
