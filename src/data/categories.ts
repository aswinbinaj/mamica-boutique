export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  subcategories: string[];
  featuredOrder: number;
}

export const CATEGORIES: Category[] = [
  {
    slug: "sarees",
    name: "Sarees",
    shortName: "Sarees",
    description:
      "Hand-selected mul cotton, golden tissue, and delicately embroidered sarees crafted for effortless grace from casual outings to festive gatherings.",
    image: "/images/products/saree-offwhite-multi.webp",
    imageAlt: "Handwoven off-white mul cotton saree with vibrant border",
    subcategories: ["Mul Cotton Sarees", "Tissue Sarees", "Embroidered Sarees"],
    featuredOrder: 1,
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    shortName: "Jewellery",
    description:
      "Antique gold-toned necklaces, emerald accents, and pearl-drop matching sets chosen to complement festive and bridal silhouettes.",
    image: "/images/products/jewel-emerald-set.webp",
    imageAlt: "Emerald green and antique gold traditional necklace set",
    subcategories: ["Necklaces", "Necklace Sets"],
    featuredOrder: 2,
  },
  {
    slug: "maternity-wear",
    name: "Maternity Wear",
    shortName: "Maternity Wear",
    description:
      "Breathable, softly tailored maternity and nursing dresses featuring relaxed fits and thoughtful front feeding access.",
    image: "/images/products/mat-yellow-2.webp",
    imageAlt: "Comfortable yellow maternity and nursing dress",
    subcategories: ["Feeding Dresses", "Casual Maternity"],
    featuredOrder: 3,
  },
  {
    slug: "ready-to-wear-blouses",
    name: "Ready-to-Wear Blouses",
    shortName: "Blouses",
    description:
      "Refined silk and embroidered ready-to-wear blouses tailored for instant saree pairing with timeless boutique finishing.",
    image: "/images/home/cat-blouses.jpg",
    imageAlt: "Ivory raw silk blouse with delicate antique gold embroidery",
    subcategories: ["Embroidered Blouses", "Silk Blouses"],
    featuredOrder: 4,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
