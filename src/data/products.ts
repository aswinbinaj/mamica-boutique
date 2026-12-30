export interface ProductColorOption {
  name: string;
  hex: string;
  primaryImageIndex: number; // Points to index inside product.images
}

export interface ProductImage {
  url: string;
  alt: string;
  colorName?: string; // Enables clicking a gallery image to auto-select the colour!
}

export interface ProductVariant {
  sku: string;
  color: string;
  size: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  subcategory: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  highlights: string[];
  fabric: string;
  careInstructions: string[];
  sizeChartId: string;
  images: ProductImage[];
  colors: ProductColorOption[];
  sizes: string[];
  variants: ProductVariant[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
  popularityScore: number;
  createdAt: string;
}

export const PRODUCTS: Product[] = [
  // ================= SAREES =================
  {
    id: "prod-saree-pastel-green",
    slug: "pastel-green-floral-embroidered-saree",
    name: "Pastel Green Floral Embroidered Saree",
    categorySlug: "sarees",
    subcategory: "Embroidered Sarees",
    sku: "ES-001",
    price: 54.0,
    compareAtPrice: 68.0,
    description:
      "Refresh your ethnic wardrobe with this graceful pastel green saree, featuring delicate yellow floral embroidery and a subtle silver border. Finished with elegant green tassels, its soft colour palette and refined detailing make it a beautiful choice for daytime celebrations and festive gatherings.",
    highlights: [
      "Delicate yellow floral threadwork across the body",
      "Refined silver woven border with matching green tassels",
      "Includes matching unstitched blouse piece (~0.8m)",
      "Lightweight drape ideal for all-day wear",
    ],
    fabric: "Soft Cotton-Silk Blend with Resham Embroidery",
    careInstructions: [
      "Dry clean recommended to preserve floral embroidery and tassels",
      "Steam iron lightly on the reverse side at low heat",
      "Store folded in a breathable cotton muslin bag",
    ],
    sizeChartId: "sarees",
    images: [
      {
        url: "/images/products/saree-pastel-green-1.webp",
        alt: "Pastel Green Floral Embroidered Saree full drape view",
        colorName: "Pastel Green",
      },
      {
        url: "/images/products/saree-pastel-green-2.webp",
        alt: "Pastel Green Floral Embroidered Saree border and tassel close-up",
        colorName: "Sage & Silver",
      },
    ],
    colors: [
      { name: "Pastel Green", hex: "#A8C3A0", primaryImageIndex: 0 },
      { name: "Sage & Silver", hex: "#8FA89B", primaryImageIndex: 1 },
    ],
    sizes: ["Free Size"],
    variants: [
      { sku: "ES-001-PG-FS", color: "Pastel Green", size: "Free Size", price: 54.0, compareAtPrice: 68.0, stock: 5 },
      { sku: "ES-001-SS-FS", color: "Sage & Silver", size: "Free Size", price: 54.0, compareAtPrice: 68.0, stock: 2 },
    ],
    isNewArrival: true,
    isFeatured: true,
    isBestseller: true,
    popularityScore: 98,
    createdAt: "2026-12-20",
  },
  {
    id: "prod-saree-golden-tissue",
    slug: "golden-tissue-saree-with-pink-border",
    name: "Golden Tissue Saree with Pink Border",
    categorySlug: "sarees",
    subcategory: "Tissue Sarees",
    sku: "TS-001",
    price: 78.0,
    compareAtPrice: 92.0,
    description:
      "Make an elegant statement with this stunning golden tissue saree, featuring a rich golden shimmer, beautiful pink borders and stylish matching tassels. Its radiant finish and traditional detailing make it a wonderful choice for weddings, festive celebrations and evening receptions.",
    highlights: [
      "Luminous antique-gold tissue shimmer weave",
      "Contrasting rose-pink woven borders with matching tassels",
      "Includes matching unstitched blouse piece (~0.8m)",
      "Elegantly packed in boutique protective wrap",
    ],
    fabric: "Woven Tissue Organza Blend with Zari Borders",
    careInstructions: [
      "Dry clean only",
      "Keep away from direct perfume sprays to preserve metallic lustre",
      "Refold periodically along alternate creases when storing",
    ],
    sizeChartId: "sarees",
    images: [
      {
        url: "/images/products/saree-golden-tissue-1.webp",
        alt: "Golden Tissue Saree with Pink Border drape view",
        colorName: "Gold & Rose Pink",
      },
      {
        url: "/images/products/saree-golden-tissue-2.webp",
        alt: "Golden Tissue Saree pallu and tassel detail",
        colorName: "Champagne Gold",
      },
    ],
    colors: [
      { name: "Gold & Rose Pink", hex: "#D4A373", primaryImageIndex: 0 },
      { name: "Champagne Gold", hex: "#E6C79C", primaryImageIndex: 1 },
    ],
    sizes: ["Free Size"],
    variants: [
      { sku: "TS-001-GRP-FS", color: "Gold & Rose Pink", size: "Free Size", price: 78.0, compareAtPrice: 92.0, stock: 3 },
      { sku: "TS-001-CG-FS", color: "Champagne Gold", size: "Free Size", price: 78.0, compareAtPrice: 92.0, stock: 1 },
    ],
    isFeatured: true,
    isBestseller: true,
    popularityScore: 95,
    createdAt: "2026-12-18",
  },
  {
    id: "prod-saree-offwhite-multi",
    slug: "off-white-multicolour-border-mul-cotton-saree",
    name: "Off-White Multicolour Border Mul Cotton Saree",
    categorySlug: "sarees",
    subcategory: "Mul Cotton Sarees",
    sku: "MCS-006",
    price: 46.0,
    description:
      "This elegant off-white mul cotton saree features a distinctive orange, peach and navy striped border, complemented by delicate golden detailing and beautiful cream tassels. Its timeless design combines simplicity and sophistication, making it suitable for both everyday ethnic styling and festive occasions.",
    highlights: [
      "Ultra-soft 120-count breathable mul cotton",
      "Orange, peach & navy striped border with gold accent",
      "Hand-finished cream tassels along the pallu",
      "Featherlight comfort for long gatherings",
    ],
    fabric: "100% Pure 120-Count Mul Cotton",
    careInstructions: [
      "Gentle cold hand wash separately using mild detergent",
      "Dry flat in shade to keep colours vibrant",
      "Iron lightly while slightly damp",
    ],
    sizeChartId: "sarees",
    images: [
      {
        url: "/images/products/saree-offwhite-multi.webp",
        alt: "Off-White Multicolour Border Mul Cotton Saree",
        colorName: "Off-White & Multicolour",
      },
      {
        url: "/images/products/saree-offwhite-red.webp",
        alt: "Off-White & Red border comparison detail",
        colorName: "Off-White & Red",
      },
    ],
    colors: [
      { name: "Off-White & Multicolour", hex: "#E88D67", primaryImageIndex: 0 },
      { name: "Off-White & Red", hex: "#9B2226", primaryImageIndex: 1 },
    ],
    sizes: ["Free Size"],
    variants: [
      { sku: "MCS-006-OWM-FS", color: "Off-White & Multicolour", size: "Free Size", price: 46.0, stock: 6 },
      { sku: "MCS-006-OWR-FS", color: "Off-White & Red", size: "Free Size", price: 46.0, stock: 4 },
    ],
    isFeatured: true,
    popularityScore: 89,
    createdAt: "2026-12-16",
  },
  {
    id: "prod-saree-offwhite-red",
    slug: "off-white-red-traditional-mul-cotton-saree",
    name: "Off-White & Red Traditional Mul Cotton Saree",
    categorySlug: "sarees",
    subcategory: "Mul Cotton Sarees",
    sku: "MCS-002",
    price: 46.0,
    description:
      "Embrace timeless elegance with this beautiful off-white mul cotton saree, featuring a rich red and gold woven border with traditional geometric detailing. Finished with red tassels, it pairs effortlessly with gold-toned jewellery for cultural celebrations.",
    highlights: [
      "Classic ivory and vermilion red traditional palette",
      "Intricate woven gold geometric zari border",
      "Finished with hand-tied red tassels",
    ],
    fabric: "100% Pure 120-Count Mul Cotton",
    careInstructions: [
      "Dry clean recommended for the first wash",
      "Subsequent gentle cold hand wash separately",
      "Line dry in shade",
    ],
    sizeChartId: "sarees",
    images: [
      {
        url: "/images/products/saree-offwhite-red.webp",
        alt: "Off-White & Red Traditional Mul Cotton Saree",
        colorName: "Off-White & Red",
      },
    ],
    colors: [{ name: "Off-White & Red", hex: "#A4161A", primaryImageIndex: 0 }],
    sizes: ["Free Size"],
    variants: [
      { sku: "MCS-002-OWR-FS", color: "Off-White & Red", size: "Free Size", price: 46.0, stock: 4 },
    ],
    popularityScore: 84,
    createdAt: "2026-12-14",
  },
  {
    id: "prod-saree-lime-purple",
    slug: "lime-green-purple-zari-mul-cotton-saree",
    name: "Lime Green & Purple Zari Mul Cotton Saree",
    categorySlug: "sarees",
    subcategory: "Mul Cotton Sarees",
    sku: "MCS-001",
    price: 48.0,
    compareAtPrice: 58.0,
    description:
      "Enhance your ethnic wardrobe with this beautiful 120-count mul cotton saree, featuring a vibrant lime green body, rich golden zari pallu and elegant purple and green borders. Finished with matching tassels for unmistakable festive charm.",
    highlights: [
      "Vibrant lime green paired with royal purple zari border",
      "Fine 120-count breathable mul cotton weave",
      "Rich golden pallu finish with matching tassels",
    ],
    fabric: "100% Pure 120-Count Mul Cotton with Zari Pallu",
    careInstructions: [
      "Dry clean recommended to maintain zari sheen",
      "Store in a cool dry space away from direct sunlight",
    ],
    sizeChartId: "sarees",
    images: [
      {
        url: "/images/products/saree-lime-purple.webp",
        alt: "Lime Green & Purple Zari Mul Cotton Saree",
        colorName: "Lime & Purple",
      },
    ],
    colors: [{ name: "Lime & Purple", hex: "#8AB17D", primaryImageIndex: 0 }],
    sizes: ["Free Size"],
    variants: [
      { sku: "MCS-001-LP-FS", color: "Lime & Purple", size: "Free Size", price: 48.0, compareAtPrice: 58.0, stock: 0 },
    ],
    popularityScore: 76,
    createdAt: "2026-12-11",
  },

  // ================= JEWELLERY =================
  {
    id: "prod-jewel-emerald-set",
    slug: "emerald-green-traditional-gold-toned-necklace-set",
    name: "Emerald Green Traditional Gold-Toned Necklace Set",
    categorySlug: "jewellery",
    subcategory: "Necklace Sets",
    sku: "JS-001",
    price: 32.0,
    compareAtPrice: 39.0,
    description:
      "Complete your traditional look with this elegant gold-toned necklace set, featuring decorative gold-toned beads and deep emerald-green stone accents. Paired with matching stud earrings and an adjustable decorative dori, this set is ideal for weddings, festive celebrations and silk sarees.",
    highlights: [
      "Includes statement necklace & matching stud earrings",
      "Signature Mamica emerald-green stones & antique gold beads",
      "Adjustable decorative dori for versatile neckline styling",
      "Presented in a protective boutique gift box",
    ],
    fabric: "Antique Gold-Toned Brass Alloy & Emerald-Toned Glass Stones",
    careInstructions: [
      "Store in an airtight pouch or box after each wear",
      "Avoid direct contact with water, perfume and lotions",
      "Wipe gently with a soft dry microfibre cloth",
    ],
    sizeChartId: "jewellery",
    images: [
      {
        url: "/images/products/jewel-emerald-set.webp",
        alt: "Emerald Green Traditional Gold-Toned Necklace Set",
        colorName: "Emerald & Gold",
      },
      {
        url: "/images/products/jewel-pearl-drop.webp",
        alt: "Ruby Pearl Drop Necklace Set alternate colourway",
        colorName: "Ruby & Pearl",
      },
    ],
    colors: [
      { name: "Emerald & Gold", hex: "#0B4C25", primaryImageIndex: 0 },
      { name: "Ruby & Pearl", hex: "#8B1E3F", primaryImageIndex: 1 },
    ],
    sizes: ["Adjustable"],
    variants: [
      { sku: "JS-001-EG-ADJ", color: "Emerald & Gold", size: "Adjustable", price: 32.0, compareAtPrice: 39.0, stock: 7 },
      { sku: "JS-001-RP-ADJ", color: "Ruby & Pearl", size: "Adjustable", price: 34.0, compareAtPrice: 39.0, stock: 4 },
    ],
    isFeatured: true,
    isBestseller: true,
    popularityScore: 96,
    createdAt: "2026-12-19",
  },
  {
    id: "prod-jewel-pearl-drop",
    slug: "green-stone-pearl-drop-necklace-set",
    name: "Green Stone & Pearl Drop Necklace Set",
    categorySlug: "jewellery",
    subcategory: "Necklace Sets",
    sku: "JS-002",
    price: 34.0,
    description:
      "Add a touch of regal elegance to your jewellery collection with this stunning gold-toned necklace set. Featuring a green stone pendant, ruby-red accents and delicate pearl-style drops, complemented by matching statement earrings.",
    highlights: [
      "Necklace plus matching statement drop earrings included",
      "Rich green stone pendant with ruby accents and pearl drops",
      "Comfortable lightweight antique finish",
    ],
    fabric: "Gold-Toned Alloy, Faux Pearls & Coloured Glass Stones",
    careInstructions: [
      "Put jewellery on last after hairspray and fragrance",
      "Keep dry and store separately to prevent tangling",
    ],
    sizeChartId: "jewellery",
    images: [
      {
        url: "/images/products/jewel-pearl-drop.webp",
        alt: "Green Stone & Pearl Drop Necklace Set",
        colorName: "Gold, Green & Pearl",
      },
    ],
    colors: [{ name: "Gold, Green & Pearl", hex: "#B79456", primaryImageIndex: 0 }],
    sizes: ["Adjustable"],
    variants: [
      { sku: "JS-002-GGP-ADJ", color: "Gold, Green & Pearl", size: "Adjustable", price: 34.0, stock: 5 },
    ],
    isBestseller: true,
    popularityScore: 91,
    createdAt: "2026-12-17",
  },
  {
    id: "prod-jewel-paisley-floral",
    slug: "traditional-floral-pendant-paisley-necklace",
    name: "Traditional Floral Pendant Paisley Necklace",
    categorySlug: "jewellery",
    subcategory: "Necklaces",
    sku: "NK-002",
    price: 26.0,
    description:
      "Elevate your ethnic look with this beautifully detailed gold-toned necklace, featuring traditional paisley charms, rich red and green stone accents and a statement floral pendant finished with delicate pearl-style drops.",
    highlights: [
      "Statement floral pendant with paisley charm detailing",
      "Red and green stone highlights with bead drops",
      "Adjustable cord closure for custom drape length",
    ],
    fabric: "Antique Gold-Toned Alloy & Coloured Stones",
    careInstructions: [
      "Wipe softly with dry cotton cloth after use",
      "Store in individual soft pouch",
    ],
    sizeChartId: "jewellery",
    images: [
      {
        url: "/images/products/jewel-paisley-floral.webp",
        alt: "Traditional Floral Pendant Paisley Necklace",
        colorName: "Antique Gold",
      },
    ],
    colors: [{ name: "Antique Gold", hex: "#C29B3E", primaryImageIndex: 0 }],
    sizes: ["Adjustable"],
    variants: [
      { sku: "NK-002-AG-ADJ", color: "Antique Gold", size: "Adjustable", price: 26.0, stock: 6 },
    ],
    popularityScore: 86,
    createdAt: "2026-12-15",
  },
  {
    id: "prod-jewel-paisley-gold",
    slug: "traditional-paisley-gold-toned-necklace",
    name: "Traditional Paisley Gold-Toned Necklace",
    categorySlug: "jewellery",
    subcategory: "Necklaces",
    sku: "NK-001",
    price: 24.0,
    description:
      "Inspired by classic heritage motifs, this gold-toned necklace features intricate paisley charms, embossed decorative beads and green stone accents on a vibrant adjustable red thread tassel.",
    highlights: [
      "Intricate heritage paisley motif links",
      "Adjustable crimson thread tassel closure",
      "Pairs effortlessly with mul cotton and tissue sarees",
    ],
    fabric: "Gold-Toned Metal Alloy & Braided Silk Dori",
    careInstructions: [
      "Avoid water and harsh chemicals",
      "Store flat to keep paisley links aligned",
    ],
    sizeChartId: "jewellery",
    images: [
      {
        url: "/images/products/jewel-paisley-gold.webp",
        alt: "Traditional Paisley Gold-Toned Necklace",
        colorName: "Gold & Crimson",
      },
    ],
    colors: [{ name: "Gold & Crimson", hex: "#A88240", primaryImageIndex: 0 }],
    sizes: ["Adjustable"],
    variants: [
      { sku: "NK-001-GC-ADJ", color: "Gold & Crimson", size: "Adjustable", price: 24.0, stock: 2 },
    ],
    popularityScore: 80,
    createdAt: "2026-12-13",
  },

  // ================= MATERNITY WEAR =================
  {
    id: "prod-mat-yellow",
    slug: "yellow-cartoon-print-maternity-dress",
    name: "Yellow Cartoon Print Maternity Dress",
    categorySlug: "maternity-wear",
    subcategory: "Feeding Dresses",
    sku: "MD-004",
    price: 24.99,
    description:
      "Brighten your maternity wardrobe with this charming yellow maternity dress, featuring a playful pink print and comfortable short sleeves. Designed with a convenient front feeding opening, it offers practical nursing access and everyday softness during pregnancy and motherhood.",
    highlights: [
      "Discreet front feeding opening for effortless nursing",
      "Soft breathable fabric with gentle stretch around the bump",
      "Comfortable short sleeves & relaxed A-line silhouette",
    ],
    fabric: "Soft Breathable Cotton Blend",
    careInstructions: [
      "Machine wash cold on gentle cycle",
      "Wash with similar colours",
      "Dry flat or tumble dry low",
    ],
    sizeChartId: "maternity-wear",
    images: [
      {
        url: "/images/products/mat-yellow-1.webp",
        alt: "Yellow Cartoon Print Maternity Dress front view",
        colorName: "Butter Yellow",
      },
      {
        url: "/images/products/mat-yellow-2.webp",
        alt: "Yellow Cartoon Print Maternity Dress portrait view",
        colorName: "Butter Yellow",
      },
    ],
    colors: [{ name: "Butter Yellow", hex: "#E5C65C", primaryImageIndex: 0 }],
    sizes: ["M", "L", "XL", "2XL"],
    variants: [
      { sku: "MD-004-YL-M", color: "Butter Yellow", size: "M", price: 24.99, stock: 0 },
      { sku: "MD-004-YL-L", color: "Butter Yellow", size: "L", price: 24.99, stock: 4 },
      { sku: "MD-004-YL-XL", color: "Butter Yellow", size: "XL", price: 24.99, stock: 3 },
      { sku: "MD-004-YL-2XL", color: "Butter Yellow", size: "2XL", price: 24.99, stock: 2 },
    ],
    isNewArrival: true,
    popularityScore: 92,
    createdAt: "2026-12-26",
  },
  {
    id: "prod-mat-green-floral",
    slug: "green-floral-ethnic-print-maternity-dress",
    name: "Green Floral & Ethnic Print Maternity Dress",
    categorySlug: "maternity-wear",
    subcategory: "Casual Maternity",
    sku: "MD-003",
    price: 26.99,
    compareAtPrice: 32.0,
    description:
      "Bring colour and comfort to your maternity wardrobe with this beautiful green maternity dress, featuring a vibrant multicolour floral and ethnic print. Comfortable short sleeves and a relaxed fit make it an ideal choice for pregnancy and everyday wear.",
    highlights: [
      "Vibrant floral & ethnic print in calming forest tones",
      "Relaxed empire fit designed to grow with you",
      "Breathable fabric suited to year-round UK layering",
    ],
    fabric: "Lightweight Soft Viscose-Cotton Blend",
    careInstructions: [
      "Gentle machine wash at 30°C",
      "Reshape while damp and dry in shade",
    ],
    sizeChartId: "maternity-wear",
    images: [
      {
        url: "/images/products/mat-green-floral.webp",
        alt: "Green Floral & Ethnic Print Maternity Dress",
        colorName: "Forest Green",
      },
    ],
    colors: [{ name: "Forest Green", hex: "#2A6B4A", primaryImageIndex: 0 }],
    sizes: ["M", "L", "XL", "2XL"],
    variants: [
      { sku: "MD-003-FG-M", color: "Forest Green", size: "M", price: 26.99, compareAtPrice: 32.0, stock: 5 },
      { sku: "MD-003-FG-L", color: "Forest Green", size: "L", price: 26.99, compareAtPrice: 32.0, stock: 6 },
      { sku: "MD-003-FG-XL", color: "Forest Green", size: "XL", price: 26.99, compareAtPrice: 32.0, stock: 3 },
      { sku: "MD-003-FG-2XL", color: "Forest Green", size: "2XL", price: 26.99, compareAtPrice: 32.0, stock: 1 },
    ],
    isNewArrival: true,
    popularityScore: 90,
    createdAt: "2026-12-25",
  },
  {
    id: "prod-mat-navy-polka",
    slug: "navy-blue-polka-dot-maternity-dress",
    name: "Navy Blue Polka Dot Maternity Dress",
    categorySlug: "maternity-wear",
    subcategory: "Casual Maternity",
    sku: "MD-002",
    price: 25.99,
    description:
      "Enjoy everyday comfort with this stylish navy blue maternity dress, featuring a charming pink and white polka-dot print. Designed with comfortable short sleeves and a relaxed fit, it moves effortlessly from home comfort to casual outings.",
    highlights: [
      "Timeless navy blue with pink and white polka dots",
      "Soft drape that flatters every trimester",
      "Easy-care breathable weave",
    ],
    fabric: "Soft Breathable Cotton-Viscose",
    careInstructions: [
      "Machine wash cold with similar colours",
      "Cool iron inside out",
    ],
    sizeChartId: "maternity-wear",
    images: [
      {
        url: "/images/products/mat-navy-polka-1.webp",
        alt: "Navy Blue Polka Dot Maternity Dress full view",
        colorName: "Navy Blue",
      },
      {
        url: "/images/products/mat-navy-polka-2.webp",
        alt: "Navy Blue Polka Dot Maternity Dress side detail",
        colorName: "Navy Blue",
      },
    ],
    colors: [{ name: "Navy Blue", hex: "#1B2A4A", primaryImageIndex: 0 }],
    sizes: ["M", "L", "XL", "2XL"],
    variants: [
      { sku: "MD-002-NB-M", color: "Navy Blue", size: "M", price: 25.99, stock: 4 },
      { sku: "MD-002-NB-L", color: "Navy Blue", size: "L", price: 25.99, stock: 4 },
      { sku: "MD-002-NB-XL", color: "Navy Blue", size: "XL", price: 25.99, stock: 2 },
      { sku: "MD-002-NB-2XL", color: "Navy Blue", size: "2XL", price: 25.99, stock: 3 },
    ],
    isNewArrival: true,
    popularityScore: 87,
    createdAt: "2026-12-24",
  },
  {
    id: "prod-mat-pink-mickey",
    slug: "pink-mickey-mouse-print-maternity-dress",
    name: "Pink Mickey Mouse Print Maternity Dress",
    categorySlug: "maternity-wear",
    subcategory: "Feeding Dresses",
    sku: "MD-001",
    price: 24.99,
    description:
      "Stay comfortable throughout pregnancy and motherhood with this adorable pink maternity dress, featuring a playful cartoon print and comfortable short sleeves. The convenient front feeding opening provides easy nursing access for postnatal comfort.",
    highlights: [
      "Practical front opening for easy feeding access",
      "Soft blush pink hue with playful print",
      "Generous relaxed cut through hips and bump",
    ],
    fabric: "Soft Breathable Cotton Blend",
    careInstructions: [
      "Machine wash cold on gentle setting",
      "Do not bleach",
    ],
    sizeChartId: "maternity-wear",
    images: [
      {
        url: "/images/products/mat-pink-mickey.webp",
        alt: "Pink Mickey Mouse Print Maternity Dress",
        colorName: "Blush Pink",
      },
    ],
    colors: [{ name: "Blush Pink", hex: "#E6A8B8", primaryImageIndex: 0 }],
    sizes: ["M", "L", "XL", "2XL"],
    variants: [
      { sku: "MD-001-BP-M", color: "Blush Pink", size: "M", price: 24.99, stock: 6 },
      { sku: "MD-001-BP-L", color: "Blush Pink", size: "L", price: 24.99, stock: 5 },
      { sku: "MD-001-BP-XL", color: "Blush Pink", size: "XL", price: 24.99, stock: 2 },
      { sku: "MD-001-BP-2XL", color: "Blush Pink", size: "2XL", price: 24.99, stock: 4 },
    ],
    isNewArrival: true,
    popularityScore: 85,
    createdAt: "2026-12-23",
  },
];

export const ALL_AVAILABLE_SIZES = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.sizes))
);

export const ALL_AVAILABLE_COLORS = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.colors.map((c) => c.name)))
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === slug);
}

export function getNewArrivals(limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.isNewArrival).slice(0, limit);
}

export function getBestsellers(limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.isBestseller).slice(0, limit);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categorySlug.replace(/-/g, " ").includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.colors.some((c) => c.name.toLowerCase().includes(q))
  );
}
