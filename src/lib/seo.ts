import type { Metadata } from "next";
import { STORE_CONFIG } from "@/config/store";
import type { Product } from "@/data/products";

export function buildMetadata({
  title,
  description,
  path = "",
  image = "/images/home/hero-banner.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const fullTitle =
    title === STORE_CONFIG.brandName ? `${title} | ${STORE_CONFIG.tagline}` : `${title} | ${STORE_CONFIG.brandName}`;
  const url = `${STORE_CONFIG.siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: STORE_CONFIG.brandName,
      locale: "en_GB",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function buildProductJsonLd(product: Product) {
  const inStock = product.variants.some((v) => v.stock > 0);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) =>
      img.url.startsWith("http") ? img.url : `${STORE_CONFIG.siteUrl}${img.url}`
    ),
    description: product.description,
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: STORE_CONFIG.brandName,
    },
    offers: {
      "@type": "Offer",
      url: `${STORE_CONFIG.siteUrl}/products/${product.slug}`,
      priceCurrency: STORE_CONFIG.currency,
      price: product.price.toFixed(2),
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: STORE_CONFIG.brandName,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${STORE_CONFIG.siteUrl}${item.href}`,
    })),
  };
}
