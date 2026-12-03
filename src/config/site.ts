export const SITE_CONFIG = {
  name: "FEMMES DE LUXE FASHION",
  shortName: "FEMMES DE LUXE",
  tagline: "L'ÉLÉGANCE A SON ADRESSE",
  subtitle: "Révélez votre style, affirmez votre élégance.",
  editorialSubtitle: "Révélez votre style. Affirmez votre élégance.",
  demoNotice:
    "Aperçu de démonstration — Produits, tarifs et informations présentés à titre illustratif.",
  signature: "Une réalisation Gilles Digital Solution",
  currency: "FCFA",
  whatsapp: {
    // Numéro officiel de démonstration — facilement modifiable ici
    number: "22670155980",
    display: "+226 70 15 59 80",
    rawDisplay: "+226 70155980",
    defaultMessage:
      "Bonjour Femmes de Luxe Fashion ! Je souhaite obtenir des renseignements sur vos collections.",
  },
  contact: {
    phone: "+226 70 15 59 80",
    email: "contact@femmesdeluxefashion.com",
    address: "Quartier Chic / Avenue de la Mode — À compléter",
    city: "Ouagadougou (Adresse boutique à personnaliser)",
    hours: "Lundi – Samedi : 09h00 – 20h00 | Dimanche : Sur rendez-vous",
  },
  socials: [
    {
      name: "Instagram",
      handle: "@femmesdeluxefashion",
      href: "https://instagram.com",
    },
    {
      name: "Facebook",
      handle: "Femmes de Luxe Fashion",
      href: "https://facebook.com",
    },
    {
      name: "TikTok",
      handle: "@femmesdeluxefashion",
      href: "https://tiktok.com",
    },
  ],
  navigation: [
    { label: "Accueil", href: "/" },
    { label: "Boutique", href: "/boutique" },
    { label: "Collections", href: "/collections" },
    { label: "Nouveautés", href: "/nouveautes" },
    { label: "Promotions", href: "/promotions" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function formatPriceFCFA(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} ${SITE_CONFIG.currency}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message || SITE_CONFIG.whatsapp.defaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
}

export function buildProductWhatsAppUrl(params: {
  name: string;
  price: number;
  size?: string;
  color?: string;
  url?: string;
}): string {
  const formattedPrice = new Intl.NumberFormat("fr-FR").format(params.price);
  const details: string[] = [];
  if (params.size) details.push(`Taille : ${params.size}`);
  if (params.color) details.push(`Couleur : ${params.color}`);
  const detailsText = details.length > 0 ? ` (${details.join(", ")})` : "";
  const linkText = params.url ? `\nLien : ${params.url}` : "";

  const message = `Bonjour Femmes de Luxe Fashion ! Je souhaite avoir plus d'informations sur le produit ${params.name}${detailsText}, affiché au prix de ${formattedPrice} FCFA.${linkText}`;
  return buildWhatsAppUrl(message);
}
