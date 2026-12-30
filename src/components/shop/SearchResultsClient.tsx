"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { searchProducts, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function SearchResultsClient({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [input, setInput] = useState(initialQuery);
  const results = initialQuery.trim() ? searchProducts(initialQuery) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(input.trim())}`);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-10 md:py-14">
      <form
        onSubmit={handleSubmit}
        className="max-w-xl flex items-center border-b border-[#16201a] pb-2.5 gap-3 mb-10"
      >
        <Search className="w-5 h-5 text-[#806230]" />
        <input
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search sarees, jewellery, maternity wear..."
          className="flex-1 bg-transparent font-display text-2xl text-[#16201a] outline-none placeholder:text-[#66695f]/60"
        />
        <button
          type="submit"
          className="text-xs uppercase tracking-[0.2em] text-[#0b4c25] hover:text-[#806230] cursor-pointer"
        >
          Search
        </button>
      </form>

      {!initialQuery.trim() ? (
        <div>
          <h2 className="font-display text-2xl text-[#16201a] mb-6">
            Explore Popular Pieces
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : results.length > 0 ? (
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#806230] mb-6">
            {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{initialQuery}&rdquo;
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : (
        <div className="py-16 text-center bg-[#fbf9f4] border border-[#ece7db]">
          <h2 className="font-display text-3xl text-[#16201a]">
            No results found for &ldquo;{initialQuery}&rdquo;
          </h2>
          <p className="mt-2 text-sm text-[#66695f]">
            Try a different term like &ldquo;saree&rdquo;, &ldquo;emerald&rdquo;, &ldquo;maternity&rdquo;, or &ldquo;blouse&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
