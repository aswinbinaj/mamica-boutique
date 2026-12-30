import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

interface EditorialProductGridProps {
  title: string;
  subtitle: string;
  products: Product[];
  viewAllHref: string;
  viewAllLabel?: string;
  tinted?: boolean;
}

export function EditorialProductGrid({
  title,
  subtitle,
  products,
  viewAllHref,
  viewAllLabel = "View All",
  tinted = false,
}: EditorialProductGridProps) {
  return (
    <section
      className={`py-16 md:py-24 lg:py-28 ${tinted ? "bg-[#fbf9f4]" : "bg-white"}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-[36px] md:text-[46px] font-normal text-[#16201a] leading-tight">
            {title}
          </h2>
          <div className="gold-divider" />
          <p className="text-[14px] md:text-[15px] text-[#66695f] font-light">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group block text-center"
            >
              <div className="relative aspect-[3/4] w-full bg-[#efebe2] overflow-hidden">
                <Image
                  src={product.images[0].url}
                  alt={product.images[0].alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-[19px] md:text-[21px] font-normal leading-snug text-[#16201a] group-hover:text-[#0b4c25] transition-colors px-1">
                {product.name}
              </h3>
              <p className="mt-1.5 text-[13px] md:text-[14px] text-[#806230] tracking-[0.04em]">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <Link href={viewAllHref} className="gold-link">
            {viewAllLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
