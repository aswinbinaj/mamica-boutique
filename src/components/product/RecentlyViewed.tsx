"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/data/products";
import { useRecentlyViewedStore } from "@/store/recently-viewed";
import { ProductCard } from "./ProductCard";

export function RecentlyViewed({ currentProductId }: { currentProductId?: string }) {
  const [mounted, setMounted] = useState(false);
  const productIds = useRecentlyViewedStore((s) => s.productIds);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const items = productIds
    .filter((id) => id !== currentProductId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="py-14 md:py-20 bg-[#fbf9f4] border-t border-[#ece7db]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#806230]">
              Your Browsing History
            </p>
            <h2 className="mt-1 font-display text-3xl md:text-4xl text-[#16201a]">
              Recently Viewed
            </h2>
          </div>
          <Link href="/shop" className="gold-link hidden sm:inline-block">
            Explore All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
