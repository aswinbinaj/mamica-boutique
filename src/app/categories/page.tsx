import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "All Categories",
  description:
    "Browse Mamica Boutique collections: Sarees, Jewellery, Maternity Wear, and Ready-to-Wear Blouses.",
  path: "/categories",
});

export default function CategoriesIndexPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Categories", href: "/categories" },
            ]}
          />
          <h1 className="mt-5 font-display text-4xl md:text-5xl text-[#16201a]">
            Our Collections
          </h1>
          <p className="mt-2.5 text-sm md:text-base text-[#474b43] font-light max-w-xl">
            Discover timeless drapes, heritage jewellery, breathable maternity styles, and ready-to-wear blouses.
          </p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORIES.map((category) => {
            const count = getProductsByCategory(category.slug).length;
            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-[0.9fr_1.1fr] bg-[#fbf9f4] border border-[#ece7db] hover:border-[#b79456] transition-colors overflow-hidden"
              >
                <div className="relative aspect-[3/4] sm:aspect-auto sm:min-h-[280px] bg-[#efebe2] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#806230]">
                      {count} {count === 1 ? "Style" : "Styles"}
                    </p>
                    <h2 className="mt-2 font-display text-3xl text-[#16201a] group-hover:text-[#0b4c25] transition-colors">
                      {category.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#474b43] font-light">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#0b4c25]">
                    Explore Collection
                    <ArrowRight className="w-4 h-4 text-[#b79456] transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
