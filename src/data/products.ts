import { CategorySlug } from "./categories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isCoupDeCoeur?: boolean;
  availability: "En stock" | "Édition limitée" | "Sur commande";
  sizes: string[];
  colors: ProductColor[];
  shortDescription: string;
  description: string;
  material: string;
  addedAt: string;
  image: string;
  gallery: string[];
}

const pexels = (id: string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const PRODUCTS: Product[] = [
  // ROBES (4 produits - images uniques)
  {
    id: "prd-01",
    slug: "robe-soir-etoile-noire",
    name: "Robe du Soir Étoile Noire",
    category: "robes",
    categoryLabel: "Robes",
    price: 185000,
    oldPrice: 230000,
    discountPercent: 20,
    isNew: true,
    isFeatured: true,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Noir Profond", hex: "#101010" },
      { name: "Champagne", hex: "#E8DCCB" },
    ],
    shortDescription:
      "Robe longue fendue à reflets satinés, pensée pour les soirées de gala.",
    description:
      "Confectionnée dans une étoffe fluide au tombé architectural, la Robe du Soir Étoile Noire sublime la silhouette avec un décolleté sculptural et une fente latérale délicate. Idéale pour vos réceptions les plus prestigieuses.",
    material: "Crêpe de soie & doublure satinée",
    addedAt: "Décembre 2026",
    image: pexels("41361987"),
    gallery: [pexels("41361987"), pexels("40980820"), pexels("32263994")],
  },
  {
    id: "prd-02",
    slug: "robe-gala-eclat-champagne",
    name: "Robe Gala Éclat Champagne",
    category: "robes",
    categoryLabel: "Robes",
    price: 215000,
    isNew: true,
    isFeatured: true,
    availability: "Édition limitée",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Or Champagne", hex: "#C6A15B" },
      { name: "Ivoire", hex: "#FAF8F4" },
    ],
    shortDescription:
      "Robe brodée de reflets scintillants avec jeu de transparence raffiné.",
    description:
      "Une pièce maîtresse ornée de broderies lumineuses captant chaque éclat. Sa coupe ajustée à la taille met en valeur la posture tout en offrant une aisance remarquable.",
    material: "Tulle brodé de sequins fins & soie",
    addedAt: "Décembre 2026",
    image: pexels("39873880"),
    gallery: [pexels("39873880"), pexels("41345692"), pexels("40980820")],
  },
  {
    id: "prd-03",
    slug: "robe-atelier-lumiere",
    name: "Robe Atelier Lumière",
    category: "robes",
    categoryLabel: "Robes",
    price: 165000,
    isNew: false,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Noir Encre", hex: "#141414" },
      { name: "Brun Moka", hex: "#554238" },
    ],
    shortDescription:
      "Robe couture à drapé fluide et finitions minimalistes haute couture.",
    description:
      "Inspirée des ateliers parisiens, la Robe Atelier Lumière se distingue par son drapé asymétrique et sa ligne pure. Une élégance intemporelle pour dîners privés et cérémonies.",
    material: "Satin duchesse & mousseline",
    addedAt: "Novembre 2026",
    image: pexels("40980820"),
    gallery: [pexels("40980820"), pexels("41361987")],
  },
  {
    id: "prd-04",
    slug: "robe-cocktail-carmin-soleil",
    name: "Robe Cocktail Carmin Soleil",
    category: "robes",
    categoryLabel: "Robes",
    price: 125000,
    oldPrice: 155000,
    discountPercent: 19,
    isNew: false,
    isFeatured: true,
    availability: "En stock",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Rouge Carmin", hex: "#8E1B26" },
      { name: "Noir Profond", hex: "#101010" },
    ],
    shortDescription:
      "Robe midi structurée à la teinte vibrante et coupe flatteuse.",
    description:
      "Audacieuse et solaire, cette robe midi épouse les courbes avec justesse. Parfaite pour les cocktails en plein air comme pour les vernissages.",
    material: "Crêpe stretch haut de gamme",
    addedAt: "Novembre 2026",
    image: pexels("8579584"),
    gallery: [pexels("8579584"), pexels("32263994")],
  },

  // ENSEMBLES (4 produits - images uniques)
  {
    id: "prd-05",
    slug: "ensemble-tailleur-ivoire-supreme",
    name: "Ensemble Tailleur Ivoire Suprême",
    category: "ensembles",
    categoryLabel: "Ensembles",
    price: 145000,
    isNew: true,
    isFeatured: true,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blanc Ivoire", hex: "#FAF8F4" },
      { name: "Beige Sable", hex: "#E8DCCB" },
    ],
    shortDescription:
      "Blazer croisé à revers satinés accompagné d'un pantalon taille haute fluide.",
    description:
      "Le summum du power-dressing féminin. Sa coupe droite et ses épaules délicatement structurées offrent une allure impeccable du matin jusqu'au soir.",
    material: "Laine froide & doublure viscose",
    addedAt: "Décembre 2026",
    image: pexels("13064308"),
    gallery: [pexels("13064308"), pexels("33401602"), pexels("15255701")],
  },
  {
    id: "prd-06",
    slug: "ensemble-blazer-urbain-gris-perle",
    name: "Ensemble Blazer Urbain Perle",
    category: "ensembles",
    categoryLabel: "Ensembles",
    price: 118000,
    oldPrice: 145000,
    discountPercent: 19,
    isNew: true,
    availability: "En stock",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Gris Perle", hex: "#B7B5B2" },
      { name: "Anthracite", hex: "#2C2C2C" },
    ],
    shortDescription:
      "Veste blazer moderne associée à un haut coordonné pour un chic sans effort.",
    description:
      "Pensé pour la femme active et raffinée, cet ensemble marie précision de coupe et souplesse du tissu. Se porte aussi bien avec des escarpins qu'avec des sandales minimalistes.",
    material: "Twill de coton & élasthanne",
    addedAt: "Décembre 2026",
    image: pexels("15255701"),
    gallery: [pexels("15255701"), pexels("30479352")],
  },
  {
    id: "prd-07",
    slug: "ensemble-noir-paris-jupe",
    name: "Ensemble Tailleur Jupe Paris",
    category: "ensembles",
    categoryLabel: "Ensembles",
    price: 135000,
    isNew: false,
    isFeatured: true,
    availability: "En stock",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Noir Profond", hex: "#101010" },
      { name: "Brun Tabac", hex: "#554238" },
    ],
    shortDescription:
      "Blazer ajusté à boutonnage discret et jupe droite fendue.",
    description:
      "Un grand classique revisité avec des proportions contemporaines. L'alliance parfaite entre autorité élégante et féminité assumée.",
    material: "Gabardine italienne",
    addedAt: "Novembre 2026",
    image: pexels("30479352"),
    gallery: [pexels("30479352"), pexels("13064308")],
  },
  {
    id: "prd-08",
    slug: "ensemble-capsule-monochrome",
    name: "Ensemble Capsule Monochrome",
    category: "ensembles",
    categoryLabel: "Ensembles",
    price: 152000,
    isNew: false,
    availability: "Sur commande",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#C6A15B" },
      { name: "Noir", hex: "#101010" },
    ],
    shortDescription:
      "Tailleur pantalon aux lignes épurées, disponible en plusieurs nuances.",
    description:
      "Conçu comme une seconde peau architecturale, cet ensemble monochrome allonge la silhouette grâce à son pantalon palazzo fluide.",
    material: "Crêpe structuré premium",
    addedAt: "Octobre 2026",
    image: pexels("10548125"),
    gallery: [pexels("10548125"), pexels("33401602")],
  },

  // SACS (4 produits - images uniques)
  {
    id: "prd-09",
    slug: "sac-a-main-heritage-dore",
    name: "Sac à Main Héritage Doré",
    category: "sacs",
    categoryLabel: "Sacs",
    price: 98000,
    isNew: true,
    isFeatured: true,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [
      { name: "Brun Cognac", hex: "#6F4E37" },
      { name: "Noir", hex: "#101010" },
    ],
    shortDescription:
      "Sac structuré en cuir grainé avec chaîne maillons dorés.",
    description:
      "Pièce phare de notre maroquinerie, le Sac Héritage Doré associe cuir pleine fleur souple et bijouterie dorée à l'or fin. Doté de compartiments intérieurs doublés de suédine.",
    material: "Cuir de veau pleine fleur & laiton doré",
    addedAt: "Décembre 2026",
    image: pexels("29938536"),
    gallery: [pexels("29938536"), pexels("20649725"), pexels("27087642")],
  },
  {
    id: "prd-10",
    slug: "sac-atelier-croco-prestige",
    name: "Sac Atelier Croco Prestige",
    category: "sacs",
    categoryLabel: "Sacs",
    price: 115000,
    oldPrice: 140000,
    discountPercent: 18,
    isNew: false,
    isFeatured: true,
    availability: "Édition limitée",
    sizes: ["Taille Unique"],
    colors: [
      { name: "Noir Onyx", hex: "#101010" },
      { name: "Chocolat", hex: "#554238" },
    ],
    shortDescription:
      "Sac de jour au fini embossé façon crocodile, fermoir sculpté.",
    description:
      "Travaillé avec un soin artisanal remarquable, ce sac impose une présence luxueuse. Sa poignée rigide et sa bandoulière amovible s'adaptent à tous vos déplacements.",
    material: "Cuir embossé crocodile & doublure coton",
    addedAt: "Novembre 2026",
    image: pexels("27087642"),
    gallery: [pexels("27087642"), pexels("8804961")],
  },
  {
    id: "prd-11",
    slug: "sac-porte-epaule-ambre",
    name: "Sac Porté Épaule Ambre",
    category: "sacs",
    categoryLabel: "Sacs",
    price: 89000,
    isNew: true,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [
      { name: "Ambre Hermès", hex: "#C86428" },
      { name: "Beige", hex: "#E8DCCB" },
    ],
    shortDescription:
      "Format compact raffiné à rabat géométrique et coutures sellier.",
    description:
      "Un équilibre parfait entre format compact et capacité optimisée. Ses surpiqûres contrastées rappellent le grand savoir-faire sellier.",
    material: "Cuir lisse italien",
    addedAt: "Décembre 2026",
    image: pexels("17036665"),
    gallery: [pexels("17036665"), pexels("20649725")],
  },
  {
    id: "prd-12",
    slug: "pochette-signature-maison",
    name: "Sac Collection Signature",
    category: "sacs",
    categoryLabel: "Sacs",
    price: 105000,
    isNew: false,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [
      { name: "Taupe", hex: "#8B7D70" },
      { name: "Ivoire", hex: "#FAF8F4" },
    ],
    shortDescription:
      "Ligne épurée et anses tubulaires pour un porté main ultra chic.",
    description:
      "Minimaliste et intemporel, le Sac Collection Signature complète aussi bien un tailleur strict qu'une robe fluide d'été.",
    material: "Cuir grainé souple",
    addedAt: "Octobre 2026",
    image: pexels("20649725"),
    gallery: [pexels("20649725"), pexels("8804961")],
  },

  // CHAUSSURES (3 produits - images uniques)
  {
    id: "prd-13",
    slug: "escarpins-dore-royale-pochette",
    name: "Escarpins Doré Royale",
    category: "chaussures",
    categoryLabel: "Chaussures",
    price: 78000,
    oldPrice: 95000,
    discountPercent: 18,
    isNew: true,
    isFeatured: true,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["36", "37", "38", "39", "40", "41"],
    colors: [
      { name: "Or Champagne", hex: "#C6A15B" },
      { name: "Argent", hex: "#D4D4D4" },
    ],
    shortDescription:
      "Escarpins à talon aiguille doré avec finitions lumineuses de soirée.",
    description:
      "Conçus pour briller sous les lustres des grands soirs, ces escarpins offrent une cambrure étudiée pour allier hauteur vertigineuse et stabilité.",
    material: "Cuir métallisé & semelle cuir",
    addedAt: "Décembre 2026",
    image: pexels("41092919"),
    gallery: [pexels("41092919"), pexels("7938119"), pexels("3023238")],
  },
  {
    id: "prd-14",
    slug: "sandales-scintillantes-or-fin",
    name: "Sandales Scintillantes Or Fin",
    category: "chaussures",
    categoryLabel: "Chaussures",
    price: 72000,
    isNew: false,
    availability: "En stock",
    sizes: ["36", "37", "38", "39", "40"],
    colors: [{ name: "Or Pailleté", hex: "#D4AF37" }],
    shortDescription:
      "Sandales à brides fines scintillantes, talon élancé de 9 cm.",
    description:
      "Finesse et lumière à chaque pas. Ces sandales subliment la cheville et s'accordent merveilleusement avec nos robes longues de gala.",
    material: "Textile satiné & cuir souple",
    addedAt: "Novembre 2026",
    image: pexels("7938119"),
    gallery: [pexels("7938119"), pexels("41092919")],
  },
  {
    id: "prd-15",
    slug: "sandales-velours-nocturne",
    name: "Sandales Velours Nocturne",
    category: "chaussures",
    categoryLabel: "Chaussures",
    price: 68000,
    isNew: false,
    isFeatured: true,
    availability: "En stock",
    sizes: ["37", "38", "39", "40", "41"],
    colors: [
      { name: "Noir Velours", hex: "#101010" },
      { name: "Beige Nude", hex: "#E8DCCB" },
    ],
    shortDescription:
      "Sandales à talon architectural noir profond, ligne minimaliste.",
    description:
      "Une silhouette pure qui traverse les saisons. Leur bride délicate maintient parfaitement le pied pour un confort durable.",
    material: "Daim velours & semelle intérieure matelassée",
    addedAt: "Octobre 2026",
    image: pexels("9219263"),
    gallery: [pexels("9219263"), pexels("3023238")],
  },

  // ACCESSOIRES (3 produits - images uniques)
  {
    id: "prd-16",
    slug: "parure-perles-et-or-imperiale",
    name: "Parure Perles & Or Impériale",
    category: "accessoires",
    categoryLabel: "Accessoires",
    price: 55000,
    oldPrice: 68000,
    discountPercent: 19,
    isNew: true,
    isFeatured: true,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [{ name: "Or & Perle Nacrée", hex: "#C6A15B" }],
    shortDescription:
      "Collier de perles nacrées rehaussé de maillons dorés à l'or fin.",
    description:
      "Un hommage intemporel à la haute joaillerie. Cette parure illumine le port de tête et transforme instantanément une tenue sobre en silhouette couture.",
    material: "Perles d'eau douce & acier doré 18k",
    addedAt: "Décembre 2026",
    image: pexels("30477156"),
    gallery: [pexels("30477156"), pexels("30522037"), pexels("21832168")],
  },
  {
    id: "prd-17",
    slug: "boucles-doreilles-celeste",
    name: "Boucles d'Oreilles Céleste",
    category: "accessoires",
    categoryLabel: "Accessoires",
    price: 38000,
    isNew: false,
    isCoupDeCoeur: true,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [{ name: "Or Poli", hex: "#C6A15B" }],
    shortDescription:
      "Boucles sculpturales dorées au fini miroir, légères et éclatantes.",
    description:
      "Dessinées pour capter la lumière naturelle du visage, les boucles Céleste allient volume sculptural et légèreté absolue.",
    material: "Laiton plaqué or 18 carats",
    addedAt: "Novembre 2026",
    image: pexels("13429391"),
    gallery: [pexels("13429391"), pexels("21832168")],
  },
  {
    id: "prd-18",
    slug: "solaires-riviera-or-noir",
    name: "Solaires Riviera Or & Noir",
    category: "accessoires",
    categoryLabel: "Accessoires",
    price: 49000,
    isNew: true,
    availability: "En stock",
    sizes: ["Taille Unique"],
    colors: [
      { name: "Noir & Or", hex: "#101010" },
      { name: "Écaille", hex: "#554238" },
    ],
    shortDescription:
      "Lunettes de soleil oversize à monture raffinée et verres UV400.",
    description:
      "Inspirées de la Côte d'Azur, les solaires Riviera offrent un charme mystérieux et une protection solaire intégrale avec charnières dorées.",
    material: "Acétate poli à la main & verres polarisés",
    addedAt: "Décembre 2026",
    image: pexels("12901653"),
    gallery: [pexels("12901653"), pexels("11429979"), pexels("35766179")],
  },
];

export const HERO_IMAGE = pexels("41345692", 1600);

export const EDITORIAL_IMAGES = {
  collectionNight: pexels("32263994", 1200),
  collectionTailoring: pexels("33401602", 1200),
  collectionLeather: pexels("8804961", 1200),
  promoBanner: pexels("35766179", 1600),
  aboutMain: pexels("11883193", 1200),
  aboutSecondary: pexels("7749021", 1200),
};

export const INSTAGRAM_GALLERY = [
  {
    id: "ig-1",
    image: pexels("11429979", 800),
    caption: "Éclat doré & silhouette solaire",
  },
  {
    id: "ig-2",
    image: pexels("7262973", 800),
    caption: "L'intemporalité des perles",
  },
  {
    id: "ig-3",
    image: pexels("21832168", 800),
    caption: "Détails joailliers de la collection",
  },
  {
    id: "ig-4",
    image: pexels("6786807", 800),
    caption: "Portraits d'élégance",
  },
  {
    id: "ig-5",
    image: pexels("10984240", 800),
    caption: "Raffinement à chaque instant",
  },
  {
    id: "ig-6",
    image: pexels("3023238", 800),
    caption: "Pas assuré vers le prestige",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
