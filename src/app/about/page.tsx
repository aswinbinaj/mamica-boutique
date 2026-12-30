import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Elegance in Every Thread, Confidence in Every Woman. Discover the story of Mamica Boutique and its founder.",
  path: "/about",
});

const VALUES = [
  {
    title: "Authenticity",
    text: "Every saree, blouse, and necklace set is selected for honest craftsmanship, rich colourways, and enduring heritage detail.",
  },
  {
    title: "Uniqueness",
    text: "We curate small, considered edits so your festive and everyday wardrobe feels distinctly yours rather than mass-produced.",
  },
  {
    title: "Care",
    text: "From careful fabric inspection to protective packing for transit, every order is prepared with genuine attention.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            About Us –{" "}
            <em className="italic text-[#0b4c25] font-normal">Mamica Boutique</em>
          </h1>
          <p className="mt-3 font-display italic text-xl md:text-2xl text-[#806230]">
            Elegance in Every Thread, Confidence in Every Woman.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-10 pt-14 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
          <div className="relative aspect-[4/5] bg-[#efebe2] overflow-hidden border border-[#e5ded0]">
            <Image
              src="/images/home/festive-edit.jpg"
              alt="Mamica Boutique curated Indian ethnic wear"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-[15px] md:text-[16px] leading-[1.85] text-[#474b43] font-light">
            <p className="eyebrow-rule text-[#806230]">Our Story</p>

            <p className="font-display text-2xl md:text-3xl text-[#16201a] leading-snug">
              Welcome to <strong className="font-semibold text-[#0b4c25]">Mamica Boutique</strong>,
              where tradition meets timeless elegance.
            </p>

            <p>
              Mamica Boutique was born from a passion for fashion and a love for
              beautiful Indian ethnic wear. As a financial professional by career and a
              fashion enthusiast at heart, I have always believed in balancing ambition
              with creativity and bringing meaningful dreams to life.
            </p>

            <p>
              My journey into the world of fashion is driven by a desire to help women
              feel beautiful, confident and special. At Mamica Boutique, we bring
              together a carefully selected collection of Indian ethnic wear, blending
              traditional charm with contemporary style.
            </p>

            <p>
              From everyday elegance to special occasions, we believe every woman
              deserves to find something that reflects her unique personality.
            </p>

            <p>
              Our promise is to offer beautiful styles, quality choices and a shopping
              experience that feels personal and special.
            </p>

            <p>
              Thank you for being part of our journey and supporting this dream.
            </p>

            <div className="pt-4 border-t border-[#e5ded0] space-y-2">
              <p className="text-[#16201a] font-medium leading-relaxed">
                With love,
                <br />
                Founder – Mamica Boutique
              </p>
              <p className="font-display italic text-xl md:text-2xl text-[#0b4c25] pt-1">
                Celebrate Your Style. Embrace Your Elegance.
              </p>
            </div>

            <div className="pt-3">
              <Link
                href="/shop"
                className="inline-block px-8 py-3.5 bg-[#0b4c25] text-white text-xs font-medium uppercase tracking-[0.22em] hover:bg-[#176538] transition-colors"
              >
                Explore the Collection
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#ece7db] pt-14">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-[#fbf9f4] border border-[#e5ded0] p-7">
              <h2 className="font-display text-3xl text-[#0b4c25]">{v.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#474b43] font-light">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
