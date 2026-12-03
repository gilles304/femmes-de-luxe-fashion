export type CategorySlug =
  | "robes"
  | "ensembles"
  | "sacs"
  | "chaussures"
  | "accessoires";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  countLabel: string;
}

const pexels = (id: string, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const CATEGORIES: Category[] = [
  {
    slug: "robes",
    name: "Robes",
    tagline: "Silhouettes du soir & coupes architecturales",
    description:
      "Des robes de soirée et de cocktail pensées pour magnifier chaque mouvement avec grâce.",
    image: pexels("41345692", 1000),
    countLabel: "Pièces d'exception",
  },
  {
    slug: "ensembles",
    name: "Ensembles",
    tagline: "Tailoring contemporain & allure affirmée",
    description:
      "Tailleurs structurés et ensembles fluides alliant prestance et confort absolu.",
    image: pexels("33401602", 1000),
    countLabel: "Coupes structurées",
  },
  {
    slug: "sacs",
    name: "Sacs",
    tagline: "Maroquinerie fine & finitions dorées",
    description:
      "Sacs à main en cuir véritable et pochettes de soirée aux détails joailliers.",
    image: pexels("29938536", 1000),
    countLabel: "Éditions limitées",
  },
  {
    slug: "chaussures",
    name: "Chaussures",
    tagline: "Escarpins sculptés & sandales de gala",
    description:
      "Souliers féminins à talons fins, pensés pour élancer la silhouette avec raffinement.",
    image: pexels("41092919", 1000),
    countLabel: "Savoir-faire d'art",
  },
  {
    slug: "accessoires",
    name: "Accessoires",
    tagline: "Éclat doré, perles & solaires signature",
    description:
      "Bijoux sculpturaux et lunettes de soleil pour signer votre allure d'une touche de lumière.",
    image: pexels("11429979", 1000),
    countLabel: "Touches finales",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
