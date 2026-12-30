"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { useWishlistStore } from "@/store/wishlist";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const productIds = useWishlistStore((s) => s.productIds);
  const clear = useWishlistStore((s) => s.clear);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = mounted
    ? productIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
    : [];

  return (
    <div className="bg-white min-h-[70vh] pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Wishlist", href: "/wishlist" },
              ]}
            />
            <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
              Saved Wishlist
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-xs uppercase tracking-[0.18em] text-[#806230] underline underline-offset-4 hover:text-[#0b4c25] cursor-pointer self-start sm:self-auto"
            >
              Clear Wishlist
            </button>
          )}
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12">
        {!mounted ? (
          <div className="h-40" />
        ) : items.length === 0 ? (
          <div className="py-20 text-center bg-[#fbf9f4] border border-[#ece7db] px-6">
            <div className="w-16 h-16 rounded-full bg-[#efebe2] mx-auto flex items-center justify-center mb-4">
              <Heart className="w-7 h-7 text-[#806230] stroke-[1.5]" />
            </div>
            <h2 className="font-display text-3xl text-[#16201a]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm text-[#66695f] max-w-md mx-auto">
              Tap the heart icon on any saree, necklace set, maternity dress, or blouse to save your favourites here.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538] transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
