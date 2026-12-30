"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Heart,
  Link2,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { Product } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { getWhatsAppUrl, STORE_CONFIG } from "@/config/store";
import { formatPrice, getDiscountPercent } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useRecentlyViewedStore } from "@/store/recently-viewed";
import { useUIStore } from "@/store/ui";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ProductGallery } from "./ProductGallery";
import { SizeGuideModal } from "./SizeGuideModal";
import { ProductCard } from "./ProductCard";
import { RecentlyViewed } from "./RecentlyViewed";

interface ProductDetailsClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailsClient({
  product,
  relatedProducts,
}: ProductDetailsClientProps) {
  const router = useRouter();
  const category = getCategoryBySlug(product.categorySlug);

  // Default to first colour; require explicit selection only if multiple sizes exist!
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : ""
  );
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeError, setSizeError] = useState<string>("");
  const [sizeGuideOpen, setSizeGuideOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [openAccordion, setOpenAccordion] = useState<string>("description");

  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isSaved = useWishlistStore((s) => s.productIds.includes(product.id));
  const recordViewed = useRecentlyViewedStore((s) => s.record);
  const showToast = useUIStore((s) => s.showToast);

  useEffect(() => {
    setMounted(true);
    recordViewed(product.id);
  }, [product.id, recordViewed]);

  // Active variant lookup based on colour & size
  const activeVariant = useMemo(() => {
    if (selectedSize) {
      return (
        product.variants.find(
          (v) => v.color === selectedColor && v.size === selectedSize
        ) ?? null
      );
    }
    return product.variants.find((v) => v.color === selectedColor) ?? product.variants[0];
  }, [product.variants, selectedColor, selectedSize]);

  const colorTotalStock = useMemo(
    () =>
      product.variants
        .filter((v) => v.color === selectedColor)
        .reduce((sum, v) => sum + v.stock, 0),
    [product.variants, selectedColor]
  );

  const displayPrice = activeVariant?.price ?? product.price;
  const displayCompareAt = activeVariant?.compareAtPrice ?? product.compareAtPrice;
  const discountPct = getDiscountPercent(displayPrice, displayCompareAt);
  const displaySku = activeVariant?.sku ?? product.sku;
  const availableStock = selectedSize
    ? activeVariant?.stock ?? 0
    : colorTotalStock;

  // Selecting a colour switches to its primary gallery image
  const handleSelectColor = (colorName: string) => {
    setSelectedColor(colorName);
    setSizeError("");
    setQuantity(1);
    const option = product.colors.find((c) => c.name === colorName);
    if (option && product.images[option.primaryImageIndex]) {
      setActiveImageIndex(option.primaryImageIndex);
    }
    // If selected size is unavailable in the new colour, clear it
    if (selectedSize) {
      const match = product.variants.find(
        (v) => v.color === colorName && v.size === selectedSize && v.stock > 0
      );
      if (!match && product.sizes.length > 1) {
        setSelectedSize("");
      }
    }
  };

  // Clicking a gallery image auto-selects its matching colour variation!
  const handleSelectGalleryImage = (index: number) => {
    setActiveImageIndex(index);
    const img = product.images[index];
    if (img?.colorName && product.colors.some((c) => c.name === img.colorName)) {
      setSelectedColor(img.colorName);
      setSizeError("");
    }
  };

  const validateBeforeAdd = (): boolean => {
    if (!selectedColor && product.colors.length > 0) {
      setSizeError("Please select a colour.");
      return false;
    }
    if (!selectedSize) {
      setSizeError("Please choose a size before adding to your bag.");
      return false;
    }
    if (!activeVariant || activeVariant.stock <= 0) {
      setSizeError("This combination is currently sold out.");
      return false;
    }
    setSizeError("");
    return true;
  };

  const buildCartPayload = () => {
    const colorOption = product.colors.find((c) => c.name === selectedColor);
    const imageUrl =
      product.images[colorOption?.primaryImageIndex ?? 0]?.url ??
      product.images[0].url;
    return {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: imageUrl,
      variantSku: activeVariant!.sku,
      color: selectedColor,
      size: selectedSize,
      price: activeVariant!.price,
      compareAtPrice: activeVariant!.compareAtPrice,
      quantity,
      maxStock: activeVariant!.stock,
    };
  };

  const handleAddToBag = () => {
    if (!validateBeforeAdd()) return;
    addItem(buildCartPayload());
    showToast(`Added ${product.name} to your bag`, "success");
    openDrawer();
  };

  const handleBuyNow = () => {
    if (!validateBeforeAdd()) return;
    addItem(buildCartPayload());
    router.push("/checkout");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Product link copied to clipboard", "info");
    } catch {
      showToast("Unable to copy link", "error");
    }
  };

  const accordions = [
    {
      id: "description",
      title: "Product Description",
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-[#474b43]">
          <p>{product.description}</p>
          <ul className="list-disc pl-5 space-y-1.5">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "fabric",
      title: "Fabric & Material Details",
      content: (
        <p className="text-sm leading-relaxed text-[#474b43]">
          <strong>Primary Composition:</strong> {product.fabric}
        </p>
      ),
    },
    {
      id: "care",
      title: "Care Instructions",
      content: (
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[#474b43]">
          {product.careInstructions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "delivery",
      title: "Delivery Information",
      content: (
        <div className="space-y-2 text-sm leading-relaxed text-[#474b43]">
          <p>
            Orders are carefully packed and dispatched within{" "}
            <strong>{STORE_CONFIG.dispatchEstimate}</strong> after payment confirmation.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>UK Standard Delivery: £3.29 (2–4 working days) — Free on UK mainland orders over £50</li>
            <li>UK Express Delivery: £4.12 (1–2 working days)</li>
            <li>European Delivery: £14.99 (5–10 working days)</li>
          </ul>
        </div>
      ),
    },
    {
      id: "returns",
      title: "Return & Exchange Information",
      content: (
        <p className="text-sm leading-relaxed text-[#474b43]">
          Mamica Boutique does not accept voluntary returns. Exchange requests are
          considered within 24 hours of receiving the parcel, with a complete uncut
          360-degree unboxing video. Your statutory UK consumer rights remain unaffected.{" "}
          <Link href="/returns" className="underline text-[#0b4c25]">
            Read full policy
          </Link>
          .
        </p>
      ),
    },
  ];

  return (
    <>
      <div className="bg-white pb-16 md:pb-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-6 md:pt-8">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Shop", href: "/shop" },
                ...(category
                  ? [{ name: category.name, href: `/categories/${category.slug}` }]
                  : []),
                { name: product.name, href: `/products/${product.slug}` },
              ]}
            />
          </div>

          {/* 2-Column PDP Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-14">
            <ProductGallery
              images={product.images}
              activeIndex={activeImageIndex}
              onSelectIndex={handleSelectGalleryImage}
            />

            {/* Info Column */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.24em] text-[#806230]">
                <span>{category?.name ?? product.subcategory}</span>
                <span className="text-[#66695f] tracking-[0.12em]">SKU: {displaySku}</span>
              </div>

              <h1 className="mt-2 font-display text-[34px] md:text-[42px] font-normal leading-[1.12] text-[#16201a]">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-medium text-[#0b4c25]">
                  {formatPrice(displayPrice)}
                </span>
                {displayCompareAt && displayCompareAt > displayPrice && (
                  <>
                    <span className="text-base text-[#66695f] line-through">
                      {formatPrice(displayCompareAt)}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#0b4c25] text-[#ebd09d] text-[10px] font-medium uppercase tracking-[0.14em]">
                      Save {discountPct}%
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#474b43] line-clamp-3">
                {product.description}
              </p>

              <div className="my-6 border-t border-[#ece7db]" />

              {/* Colour Selector */}
              {product.colors.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#474b43]">
                      Colour:{" "}
                      <strong className="text-[#16201a] font-medium">
                        {selectedColor}
                      </strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {product.colors.map((color) => {
                      const isSelected = selectedColor === color.name;
                      const colorHasStock = product.variants.some(
                        (v) => v.color === color.name && v.stock > 0
                      );
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => handleSelectColor(color.name)}
                          aria-label={`Select colour ${color.name}`}
                          title={color.name}
                          className={`relative w-9 h-9 rounded-full p-0.5 border transition-all cursor-pointer ${
                            isSelected
                              ? "border-[#0b4c25] ring-2 ring-[#b79456]/50"
                              : "border-[#d9d2c3] hover:border-[#806230]"
                          } ${!colorHasStock ? "opacity-45" : ""}`}
                        >
                          <span
                            className="block w-full h-full rounded-full"
                            style={{ backgroundColor: color.hex }}
                          />
                          {!colorHasStock && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="w-full h-[1.5px] bg-[#16201a] rotate-45 block" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selector + Size Guide Link */}
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#474b43]">
                    Size:{" "}
                    <strong className="text-[#16201a] font-medium">
                      {selectedSize || "Select a size"}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#0b4c25] underline underline-offset-4 hover:text-[#806230] cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const variant = product.variants.find(
                      (v) => v.color === selectedColor && v.size === size
                    );
                    const inStock = Boolean(variant && variant.stock > 0);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!inStock}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError("");
                          setQuantity(1);
                        }}
                        className={`min-w-[56px] px-4 py-2.5 text-xs font-medium tracking-[0.06em] border transition-colors ${
                          !inStock
                            ? "border-[#ece7db] bg-[#f4f0e8] text-[#66695f]/60 line-through cursor-not-allowed"
                            : isSelected
                            ? "border-[#0b4c25] bg-[#0b4c25] text-[#ebd09d] cursor-pointer"
                            : "border-[#d9d2c3] bg-white text-[#16201a] hover:border-[#0b4c25] cursor-pointer"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {sizeError && (
                  <p className="mt-2 text-xs text-red-700 font-medium" role="alert">
                    {sizeError}
                  </p>
                )}

                {/* Stock Status */}
                <div className="mt-3 text-xs flex items-center gap-2">
                  {availableStock > 3 ? (
                    <span className="inline-flex items-center gap-1.5 text-[#0b4c25] font-medium">
                      <Check className="w-3.5 h-3.5" /> In stock — ready to dispatch
                    </span>
                  ) : availableStock > 0 ? (
                    <span className="text-[#806230] font-medium">
                      Only {availableStock} left
                      {selectedSize ? ` in ${selectedSize}` : ""} — order soon
                    </span>
                  ) : (
                    <span className="text-red-700 font-medium">Currently sold out</span>
                  )}
                </div>
              </div>

              {/* Quantity + Add to Bag + Wishlist */}
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[#d9d2c3] bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={availableStock === 0}
                    aria-label="Decrease quantity"
                    className="w-10 flex items-center justify-center text-[#16201a] hover:bg-[#fbf9f4] disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-medium flex items-center justify-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, availableStock), q + 1))
                    }
                    disabled={availableStock === 0 || quantity >= availableStock}
                    aria-label="Increase quantity"
                    className="w-10 flex items-center justify-center text-[#16201a] hover:bg-[#fbf9f4] disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  disabled={availableStock === 0}
                  className="flex-1 py-3.5 px-6 bg-[#0b4c25] text-white text-xs font-medium uppercase tracking-[0.22em] hover:bg-[#176538] disabled:bg-[#d9d2c3] disabled:text-[#66695f] disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {availableStock === 0 ? "Sold Out" : "Add to Bag"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWishlist(product.id);
                    showToast(
                      added ? "Saved to your wishlist" : "Removed from wishlist",
                      "info"
                    );
                  }}
                  aria-label="Save to wishlist"
                  className="w-12 border border-[#d9d2c3] bg-white flex items-center justify-center text-[#0b4c25] hover:border-[#0b4c25] transition-colors cursor-pointer shrink-0"
                >
                  <Heart
                    className={`w-5 h-5 stroke-[1.6] ${
                      mounted && isSaved ? "fill-[#0b4c25]" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={availableStock === 0}
                className="mt-3 w-full py-3.5 border border-[#b79456] bg-[#fbf9f4] text-[#0b4c25] text-xs font-medium uppercase tracking-[0.22em] hover:bg-[#b79456] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Buy Now
              </button>

              {/* Share Row */}
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#66695f]">
                <a
                  href={getWhatsAppUrl(
                    `Hello Mamica Boutique, I'm interested in "${product.name}" (SKU: ${displaySku}). Could you share more details?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0b4c25] hover:text-[#806230]"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  Ask on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 hover:text-[#0b4c25] cursor-pointer"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Copy Link
                </button>
              </div>

              {/* Perks Box */}
              <div className="mt-6 border border-[#e5ded0] bg-[#fbf9f4] p-4 space-y-2.5 text-xs text-[#474b43]">
                <p className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#806230] shrink-0" />
                  Free UK mainland Standard Delivery on orders over £50
                </p>
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#806230] shrink-0" />
                  Carefully inspected and packed for safe transit
                </p>
                <p className="flex items-center gap-2.5">
                  <RefreshCw className="w-4 h-4 text-[#806230] shrink-0" />
                  Exchange requests reviewed within 24 hours of delivery
                </p>
              </div>

              {/* Accordions */}
              <div className="mt-7 border-t border-[#e5ded0] divide-y divide-[#e5ded0]">
                {accordions.map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                        className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="font-display text-xl text-[#16201a]">
                          {acc.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#806230] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && <div className="pb-5">{acc.content}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20 md:mt-24 pt-14 border-t border-[#ece7db]">
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-[#16201a]">
                  You May Also Like
                </h2>
                <div className="gold-divider" />
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <RecentlyViewed currentProductId={product.id} />

      {/* Mobile Sticky Add to Bag Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#fbf9f4] border-t border-[#e5ded0] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-6px_20px_-8px_rgba(4,24,8,0.18)]">
        <div className="min-w-0">
          <p className="font-display text-base leading-tight text-[#16201a] truncate">
            {product.name}
          </p>
          <p className="text-xs font-medium text-[#0b4c25]">
            {formatPrice(displayPrice)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          disabled={availableStock === 0}
          className="px-6 py-3 bg-[#0b4c25] text-white text-[11px] uppercase tracking-[0.2em] font-medium shrink-0 disabled:opacity-50"
        >
          {availableStock === 0 ? "Sold Out" : "Add to Bag"}
        </button>
      </div>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        chartId={product.sizeChartId}
        productName={product.name}
      />
    </>
  );
}
