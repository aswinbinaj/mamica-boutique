"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/store/ui";
import { searchProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function SearchOverlay() {
  const router = useRouter();
  const isSearchOpen = useUIStore((s) => s.isSearchOpen);
  const closeSearch = useUIStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  const results = query.trim() ? searchProducts(query).slice(0, 6) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-[#041808]/45 backdrop-blur-[2px]"
            onClick={closeSearch}
          />
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-[80] bg-[#fbf9f4] border-b border-[#e5ded0] shadow-[var(--shadow-soft)]"
          >
            <div className="max-w-[1160px] mx-auto px-5 md:px-10 py-6 md:py-8">
              <form onSubmit={handleSubmit} className="flex items-center gap-4 border-b border-[#16201a] pb-3">
                <Search className="w-5 h-5 text-[#806230] shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sarees, emerald jewellery, maternity dresses..."
                  className="flex-1 bg-transparent font-display text-2xl md:text-3xl text-[#16201a] placeholder:text-[#66695f]/60 outline-none"
                  aria-label="Search Mamica Boutique"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  className="p-2 text-[#16201a] hover:text-[#0b4c25] cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {!query.trim() ? (
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#66695f]">
                  <span className="uppercase tracking-[0.2em] mr-2 text-[#806230]">Popular:</span>
                  {["Mul Cotton", "Emerald Necklace", "Tissue Saree", "Maternity Dress", "Blouse"].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3 py-1.5 border border-[#e5ded0] bg-white hover:border-[#b79456] hover:text-[#0b4c25] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              ) : results.length > 0 ? (
                <div className="mt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={closeSearch}
                        className="flex items-center gap-4 p-2.5 bg-white border border-[#ece7db] hover:border-[#b79456] transition-colors group"
                      >
                        <div className="relative w-16 h-20 bg-[#efebe2] shrink-0 overflow-hidden">
                          <Image
                            src={product.images[0].url}
                            alt={product.images[0].alt}
                            fill
                            sizes="64px"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg leading-snug text-[#16201a] line-clamp-2 group-hover:text-[#0b4c25]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#806230]">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        closeSearch();
                        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                      }}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#0b4c25] hover:text-[#806230] cursor-pointer"
                    >
                      View all results for &ldquo;{query.trim()}&rdquo;
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-10 text-center">
                  <p className="font-display text-2xl text-[#16201a]">
                    No pieces matched &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="mt-2 text-sm text-[#66695f]">
                    Try searching for sarees, jewellery, maternity wear, or silk blouses.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
