"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, X } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice, getDiscountPercent } from "@/lib/format";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";

export function ProductCard({ product }: { product: Product }) {
  const [mounted, setMounted] = useState(false);
  const [pickingSize, setPickingSize] = useState(false);

  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isSaved = useWishlistStore((s) => s.productIds.includes(product.id));
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const showToast = useUIStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const isSoldOut = totalStock === 0;
  const isLowStock = totalStock > 0 && totalStock <= 3;
  const discountPct = getDiscountPercent(product.price, product.compareAtPrice);
  const secondaryImage = product.images[1];
  const needsSizePick = product.sizes.length > 1;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `Saved "${product.name}" to your wishlist`
        : `Removed "${product.name}" from your wishlist`,
      "info"
    );
  };

  const addVariantToBag = (size: string) => {
    const variant =
      product.variants.find((v) => v.size === size && v.stock > 0) ??
      product.variants.find((v) => v.stock > 0);
    if (!variant) return;
    const colorOption = product.colors.find((c) => c.name === variant.color);
    const imgUrl =
      product.images[colorOption?.primaryImageIndex ?? 0]?.url ??
      product.images[0].url;

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: imgUrl,
      variantSku: variant.sku,
      color: variant.color,
      size: variant.size,
      price: variant.price,
      compareAtPrice: variant.compareAtPrice,
      quantity: 1,
      maxStock: variant.stock,
    });
    setPickingSize(false);
    showToast(`Added ${product.name} (${variant.size}) to your bag`, "success");
    openDrawer();
  };

  const handleCartClick = () => {
    if (isSoldOut) return;
    if (needsSizePick) {
      setPickingSize((v) => !v);
      return;
    }
    addVariantToBag(product.sizes[0]);
  };

  return (
    <article className="group flex flex-col h-full bg-white border border-[#ece7db] hover:border-[#b79456]/60 transition-colors duration-300 overflow-hidden">
      {/* Uncluttered Editorial Image Frame */}
      <div className="relative aspect-[3/4] w-full bg-[#efebe2] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover object-[center_18%] transition-all duration-700 ease-out ${
              isSoldOut ? "grayscale-[55%] opacity-80" : "group-hover:scale-105"
            } ${secondaryImage && !isSoldOut ? "group-hover:opacity-0" : ""}`}
          />
          {secondaryImage && !isSoldOut && (
            <Image
              src={secondaryImage.url}
              alt={secondaryImage.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-[center_18%] opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
            />
          )}
        </Link>

        {/* Minimal Status Pill */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
          {isSoldOut ? (
            <span className="px-2.5 py-1 rounded-full bg-[#16201a]/90 text-white text-[9px] font-medium uppercase tracking-[0.14em]">
              Sold Out
            </span>
          ) : (
            <>
              {discountPct > 0 && (
                <span className="px-2.5 py-1 rounded-full bg-[#0b4c25] text-[#ebd09d] text-[9px] font-medium uppercase tracking-[0.14em]">
                  −{discountPct}% Off
                </span>
              )}
              {isLowStock && (
                <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#0b4c25] border border-[#b79456]/40 text-[9px] font-medium tracking-[0.06em]">
                  Only {totalStock} left
                </span>
              )}
            </>
          )}
        </div>

        {/* Delicate Frosted Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={mounted && isSaved ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-[#e5ded0]/70 flex items-center justify-center text-[#0b4c25] hover:bg-white transition-colors cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 stroke-[1.7] ${
              mounted && isSaved ? "fill-[#0b4c25] text-[#0b4c25]" : ""
            }`}
          />
        </button>
      </div>

      {/* Refined Metadata Block */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 text-center">
        <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#806230] mb-1 truncate">
          {product.subcategory}
        </p>

        <Link href={`/products/${product.slug}`} className="flex-1">
          <h3 className="font-display text-[17px] sm:text-[19px] leading-snug text-[#16201a] group-hover:text-[#0b4c25] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="text-[13px] sm:text-sm font-medium text-[#0b4c25]">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-[11px] sm:text-xs text-[#66695f] line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Colour Swatches (when multiple colours exist) */}
        {product.colors.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-2.5 h-2.5 rounded-full border border-[#d9d2c3]"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}

        {/* Inline Cart Action (clean button bar or instant size picker) */}
        <div className="mt-3.5 pt-2">
          {pickingSize && !isSoldOut ? (
            <div className="space-y-2 bg-[#fbf9f4] border border-[#b79456]/45 p-2">
              <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-[#806230] px-0.5">
                <span>Select Size</span>
                <button
                  type="button"
                  onClick={() => setPickingSize(false)}
                  aria-label="Cancel size selection"
                  className="text-[#66695f] hover:text-[#0b4c25] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {product.sizes.map((size) => {
                  const inStock = product.variants.some(
                    (v) => v.size === size && v.stock > 0
                  );
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!inStock}
                      onClick={() => addVariantToBag(size)}
                      className={`px-2.5 py-1 text-[10px] font-medium border transition-colors ${
                        inStock
                          ? "bg-white border-[#d9d2c3] text-[#16201a] hover:bg-[#0b4c25] hover:text-[#ebd09d] hover:border-[#0b4c25] cursor-pointer"
                          : "bg-[#f4f0e8] border-[#ece7db] text-[#66695f]/55 line-through cursor-not-allowed"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={isSoldOut}
              onClick={handleCartClick}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-[#0b4c25]/25 bg-[#fbf9f4] text-[#0b4c25] text-[10px] font-medium uppercase tracking-[0.18em] hover:bg-[#0b4c25] hover:text-[#ebd09d] hover:border-[#0b4c25] disabled:bg-[#f4f0e8] disabled:text-[#66695f] disabled:border-[#ece7db] disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.7] shrink-0" />
              <span>{isSoldOut ? "Sold Out" : "Add to Bag"}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
