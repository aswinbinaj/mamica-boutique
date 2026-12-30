"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";

type SortOption = "featured" | "newest" | "popularity" | "price-asc" | "price-desc";

interface ShopClientProps {
  title: string;
  description: string;
  products: Product[];
  breadcrumbs: BreadcrumbItem[];
  activeCategorySlug?: string;
  showCategoryChips?: boolean;
}

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-30", label: "Under £30", min: 0, max: 30 },
  { id: "30-50", label: "£30 – £50", min: 30, max: 50 },
  { id: "over-50", label: "Over £50", min: 50, max: Infinity },
];

export function ShopClient({
  title,
  description,
  products,
  breadcrumbs,
  activeCategorySlug,
  showCategoryChips = true,
}: ShopClientProps) {
  const [sort, setSort] = useState<SortOption>("featured");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRangeId, setPriceRangeId] = useState<string>("all");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(8);

  const availableSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))),
    [products]
  );

  const availableColors = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.colors.map((c) => c.name)))),
    [products]
  );

  const toggleItem = (
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRangeId("all");
    setInStockOnly(false);
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (priceRangeId !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const filtered = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

    const matches = products.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.categorySlug)
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !product.sizes.some((s) => selectedSizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !product.colors.some((c) => selectedColors.includes(c.name))
      ) {
        return false;
      }
      if (product.price < range.min || product.price > range.max) {
        return false;
      }
      if (inStockOnly && product.variants.every((v) => v.stock === 0)) {
        return false;
      }
      return true;
    });

    const sorted = [...matches];
    sorted.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "popularity") return b.popularityScore - a.popularityScore;
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || b.popularityScore - a.popularityScore;
    });

    return sorted;
  }, [
    products,
    selectedCategories,
    selectedSizes,
    selectedColors,
    priceRangeId,
    inStockOnly,
    sort,
  ]);

  const displayed = filtered.slice(0, visibleCount);

  const renderFilterControls = () => (
    <div className="space-y-7 text-sm">
      {!activeCategorySlug && (
        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] mb-3">
            Category
          </h3>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer text-[#474b43]">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() =>
                    toggleItem(cat.slug, selectedCategories, setSelectedCategories)
                  }
                  className="accent-[#0b4c25] w-4 h-4"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] mb-3">
          Availability
        </h3>
        <label className="flex items-center gap-2.5 cursor-pointer text-[#474b43]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#0b4c25] w-4 h-4"
          />
          <span>In stock only</span>
        </label>
      </div>

      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] mb-3">
          Price Range
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex items-center gap-2.5 cursor-pointer text-[#474b43]">
              <input
                type="radio"
                name="price-range"
                checked={priceRangeId === range.id}
                onChange={() => setPriceRangeId(range.id)}
                className="accent-[#0b4c25] w-4 h-4"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {availableSizes.length > 0 && (
        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] mb-3">
            Size
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleItem(size, selectedSizes, setSelectedSizes)}
                  className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0b4c25] border-[#0b4c25] text-[#ebd09d]"
                      : "bg-white border-[#d9d2c3] text-[#16201a] hover:border-[#b79456]"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {availableColors.length > 0 && (
        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] mb-3">
            Colour
          </h3>
          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {availableColors.map((color) => (
              <label key={color} className="flex items-center gap-2.5 cursor-pointer text-[#474b43]">
                <input
                  type="checkbox"
                  checked={selectedColors.includes(color)}
                  onChange={() =>
                    toggleItem(color, selectedColors, setSelectedColors)
                  }
                  className="accent-[#0b4c25] w-4 h-4"
                />
                <span>{color}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs uppercase tracking-[0.18em] text-[#806230] underline underline-offset-4 hover:text-[#0b4c25] cursor-pointer"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-white min-h-[70vh] pb-20">
      {/* Header Banner */}
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl md:text-5xl font-normal text-[#16201a]">
                {title}
              </h1>
              <p className="mt-2.5 text-sm md:text-base text-[#474b43] font-light leading-relaxed">
                {description}
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#806230] shrink-0">
              {filtered.length} {filtered.length === 1 ? "Product" : "Products"}
            </p>
          </div>

          {showCategoryChips && (
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/shop"
                className={`px-4 py-1.5 text-xs tracking-[0.08em] border transition-colors ${
                  !activeCategorySlug
                    ? "bg-[#0b4c25] text-[#ebd09d] border-[#0b4c25]"
                    : "bg-white text-[#16201a] border-[#d9d2c3] hover:border-[#b79456]"
                }`}
              >
                All Collections
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className={`px-4 py-1.5 text-xs tracking-[0.08em] border transition-colors ${
                    activeCategorySlug === cat.slug
                      ? "bg-[#0b4c25] text-[#ebd09d] border-[#0b4c25]"
                      : "bg-white text-[#16201a] border-[#d9d2c3] hover:border-[#b79456]"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#ece7db]">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#d9d2c3] text-xs uppercase tracking-[0.14em] text-[#16201a] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b4c25]" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <p className="hidden lg:block text-xs text-[#66695f]">
            Showing <strong className="text-[#16201a]">{displayed.length}</strong> of{" "}
            <strong className="text-[#16201a]">{filtered.length}</strong> items
          </p>

          <div className="flex items-center gap-2.5 ml-auto">
            <label htmlFor="shop-sort" className="text-xs text-[#66695f] hidden sm:inline">
              Sort by:
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="px-3 py-2 text-xs border border-[#d9d2c3] bg-white text-[#16201a] focus:outline-none focus:border-[#0b4c25]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="popularity">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Sidebar + Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          <aside className="hidden lg:block">{renderFilterControls()}</aside>

          <div>
            {products.length === 0 ? (
              <div className="py-20 text-center bg-[#fbf9f4] border border-[#ece7db] px-6">
                <p className="eyebrow-rule text-[#806230] justify-center">Coming Soon</p>
                <p className="mt-3 font-display text-3xl text-[#16201a]">
                  Products coming soon
                </p>
                <p className="mt-2 text-sm text-[#66695f]">
                  Check back shortly for our latest arrivals in this collection.
                </p>
                <Link
                  href="/shop"
                  className="mt-6 inline-block px-7 py-3 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em]"
                >
                  Explore All Collections
                </Link>
              </div>
            ) : displayed.length === 0 ? (
              <div className="py-20 text-center bg-[#fbf9f4] border border-[#ece7db] px-6">
                <p className="font-display text-3xl text-[#16201a]">
                  No pieces match your filters
                </p>
                <p className="mt-2 text-sm text-[#66695f]">
                  Try clearing one or more filters to explore the collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 px-7 py-3 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
                  {displayed.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {visibleCount < filtered.length && (
                  <div className="mt-12 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 6)}
                      className="px-8 py-3.5 border border-[#b79456] text-[#0b4c25] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#0b4c25] hover:text-white hover:border-[#0b4c25] transition-colors cursor-pointer"
                    >
                      Load More ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-[90] bg-[#041808]/45"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25 }}
              className="fixed top-0 left-0 bottom-0 z-[100] w-[min(340px,90vw)] bg-[#fbf9f4] flex flex-col shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#e5ded0]">
                <h2 className="font-display text-2xl text-[#0b4c25]">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 text-[#16201a] cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">
                {renderFilterControls()}
              </div>
              <div className="p-4 bg-white border-t border-[#e5ded0]">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
                >
                  Show {filtered.length} Results
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
