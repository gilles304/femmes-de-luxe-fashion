import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { SiteIntro } from "@/components/SiteIntro";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.subtitle,
  keywords: [
    "Femmes de Luxe Fashion",
    "boutique mode féminine",
    "robes de soirée",
    "tailleurs femme",
    "sacs à main luxe",
    "mode premium",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600&family=Playfair+Display:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F4] text-[#101010] overflow-x-hidden">
        <SiteIntro />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
