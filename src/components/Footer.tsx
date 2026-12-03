"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, MessageCircle, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { LUXURY_EASE } from "./MotionPrimitives";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease: LUXURY_EASE }}
      className="bg-[#101010] text-[#FAF8F4] border-t border-[#C6A15B]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Presentation */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.22em] uppercase text-[#FAF8F4]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C6A15B] mt-2">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#E8DCCB]/75 font-light max-w-sm">
              Une maison de mode féminine dédiée à l&apos;élégance intemporelle,
              aux coupes architecturales et aux matières d&apos;exception.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C6A15B]/60 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#101010] text-[10px] uppercase tracking-[0.22em] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Commander sur WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#C6A15B] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#FAF8F4]/80">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#C6A15B] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#C6A15B] mb-5">
              Catégories
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#FAF8F4]/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/boutique?categorie=${cat.slug}`}
                    className="hover:text-[#C6A15B] transition-colors flex items-center justify-between max-w-[200px]"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-[#E8DCCB]/40">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#C6A15B] mb-5">
              Contact &amp; Réseaux
            </h3>
            <ul className="space-y-3.5 text-sm font-light text-[#FAF8F4]/80">
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  WhatsApp : {SITE_CONFIG.whatsapp.rawDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-[#E8DCCB]/70">
                  {SITE_CONFIG.contact.address}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-4">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#E8DCCB]/75 hover:text-[#C6A15B] transition-colors inline-flex items-center gap-1.5"
                >
                  {s.name === "Instagram" && <Camera className="w-3.5 h-3.5" />}
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-[#FAF8F4]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#E8DCCB]/55 font-light">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Tous droits réservés.
          </p>
          <p className="text-center text-[#E8DCCB]/45">
            {SITE_CONFIG.demoNotice}
          </p>
          <p className="text-[11px] tracking-[0.12em] text-[#E8DCCB]/45">
            {SITE_CONFIG.signature}
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
