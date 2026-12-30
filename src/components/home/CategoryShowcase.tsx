import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

export function CategoryShowcase() {
  return (
    <section className="py-16 md:py-24 lg:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-[36px] md:text-[46px] font-normal text-[#16201a] leading-tight">
            Shop by Category
          </h2>
          <div className="gold-divider" />
          <p className="text-[14px] md:text-[15px] text-[#66695f] font-light">
            Find the piece that feels like you
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group relative aspect-[3/4.3] rounded-[14px] md:rounded-[16px] overflow-hidden shadow-[var(--shadow-card)] bg-[#efebe2]"
            >
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Bottom emerald-dark gradient scrim */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,55,23,0) 42%, rgba(5,55,23,0.45) 70%, rgba(4,24,8,0.88) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 flex items-end justify-between gap-2 text-white">
                <div>
                  <h3 className="text-[14px] md:text-[17px] font-medium uppercase tracking-[0.1em] leading-snug">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-[11px] md:text-[12px] text-[#ebd09d]/90 tracking-[0.06em]">
                    View styles
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-[#ebd09d] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <Link href="/categories" className="gold-link">
            View All Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
