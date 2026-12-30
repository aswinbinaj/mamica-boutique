import type { MetadataRoute } from "next";
import { STORE_CONFIG } from "@/config/store";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/categories",
    "/featured",
    "/new-arrivals",
    "/sale",
    "/how-to-order",
    "/size-guide",
    "/about",
    "/contact",
    "/shipping",
    "/returns",
    "/terms",
    "/privacy",
    "/faq",
  ].map((route) => ({
    url: `${STORE_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${STORE_CONFIG.siteUrl}/categories/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${STORE_CONFIG.siteUrl}/products/${p.slug}`,
    lastModified: new Date(p.createdAt),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
