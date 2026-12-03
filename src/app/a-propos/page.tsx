import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import { EDITORIAL_IMAGES } from "@/data/products";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { LuxuryImage } from "@/components/LuxuryImage";
import { EditorialReveal, PhotoReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l'univers, la vision et l'engagement de Femmes de Luxe Fashion.",
};

export default function AProposPage() {
  return (
    <div className="pt-28 pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <EditorialReveal className="border-b border-[#101010]/10 pb-12 mb-16">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            La Maison — Texte de présentation modifiable
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#101010]">
            À Propos de {SITE_CONFIG.name}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#554238] font-light max-w-2xl leading-relaxed">
            {SITE_CONFIG.demoNotice} Cette page institutionnelle est prête à
            accueillir l&apos;histoire officielle et les valeurs propres de votre
            enseigne.
          </p>
        </EditorialReveal>

        {/* La Boutique & Son Univers */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
          <PhotoReveal className="lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA]">
              <LuxuryImage
                src={EDITORIAL_IMAGES.aboutMain}
                alt="Univers Femmes de Luxe Fashion"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </PhotoReveal>

          <EditorialReveal delay={0.12} className="lg:col-span-6 lg:pl-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
              01 — Notre Univers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#101010] leading-snug">
              Une adresse dédiée à l&apos;allure féminine et au raffinement
            </h2>
            <p className="mt-5 text-sm text-[#554238] font-light leading-relaxed">
              FEMMES DE LUXE FASHION est pensée comme un écrin où chaque femme
              trouve des pièces choisies avec exigence : robes de cérémonie,
              ensembles structurés, maroquinerie raffinée, souliers élancés et
              accessoires lumineux.
            </p>
            <p className="mt-4 text-sm text-[#554238] font-light leading-relaxed">
              Notre approche privilégie la qualité des coupes, l&apos;harmonie
              des teintes et le plaisir d&apos;une silhouette qui traverse le
              temps avec assurance.
            </p>
          </EditorialReveal>
        </section>

        {/* Vision & Engagement */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
          <EditorialReveal className="lg:col-span-6 order-2 lg:order-1 lg:pr-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
              02 — Notre Vision &amp; Engagement
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#101010] leading-snug">
              L&apos;écoute, le conseil et la proximité au cœur de chaque visite
            </h2>
            <p className="mt-5 text-sm text-[#554238] font-light leading-relaxed">
              Nous croyons qu&apos;une expérience de mode haut de gamme repose
              autant sur la beauté des articles que sur la qualité de
              l&apos;accompagnement.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#101010]/10 pt-6">
              <div>
                <h3 className="font-serif text-xl text-[#101010]">
                  Sélection Exigeante
                </h3>
                <p className="text-xs text-[#554238] font-light mt-1">
                  Des collections renouvelées régulièrement pour offrir
                  originalité et élégance en toutes circonstances.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#101010]">
                  Accompagnement Sur Mesure
                </h3>
                <p className="text-xs text-[#554238] font-light mt-1">
                  Conseils personnalisés de taille et d&apos;association
                  directement par message WhatsApp ou en boutique.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#101010]">
                  Transparence &amp; Simplicité
                </h3>
                <p className="text-xs text-[#554238] font-light mt-1">
                  Des fiches claires, des prix affichés en FCFA et une prise de
                  commande fluide en un clic.
                </p>
              </div>
            </div>
          </EditorialReveal>

          <PhotoReveal className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAEAEA]">
              <LuxuryImage
                src={EDITORIAL_IMAGES.aboutSecondary}
                alt="Vision Femmes de Luxe Fashion"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </PhotoReveal>
        </section>

        {/* Bottom CTA */}
        <EditorialReveal className="bg-[#101010] text-[#FAF8F4] p-10 sm:p-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#C6A15B] mb-3">
            Rencontrons-nous
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-light max-w-2xl mx-auto">
            Prête à découvrir nos collections ou à personnaliser cette boutique ?
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/boutique"
              className="bg-[#FAF8F4] text-[#101010] hover:bg-[#C6A15B] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] inline-flex items-center gap-2 transition-colors"
            >
              Explorer la boutique <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#C6A15B]/60 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#101010] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Contacter sur WhatsApp
            </a>
          </div>
        </EditorialReveal>
      </div>
    </div>
  );
}
