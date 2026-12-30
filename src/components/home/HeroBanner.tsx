"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  "Quality fabrics",
  "Everyday to festive styles",
  "Carefully packed",
];

export function HeroBanner() {
  return (
    <section
      className="relative w-full overflow-hidden min-h-[600px] md:h-[clamp(560px,calc(100vh-120px),760px)]"
      style={{
        background: "linear-gradient(180deg, #d9d6bc 0%, #e3dcc0 48%, #dad0b1 100%)",
      }}
    >
      {/* Background Editorial Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/home/hero-banner.jpg"
          alt="Model in a sage-emerald embroidered outfit with sheer dupatta"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_18%] md:object-[center_16%]"
        />
        {/* Soft ivory overlay for mobile text legibility */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(251,249,244,0.95) 0%, rgba(251,249,244,0.82) 55%, rgba(251,249,244,0.38) 100%)",
          }}
        />
        {/* Gentle left readability scrim on narrow desktops */}
        <div
          className="hidden md:block absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(227,220,192,0.88) 0%, rgba(227,220,192,0.5) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-5 md:px-10 h-full min-h-[600px] md:min-h-0 flex items-center">
        <motion.div
          initial={{ opacity: 0.96, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-[540px] py-16 md:py-0"
        >
          <p className="eyebrow-rule text-[#6f5418]">Mamica Boutique</p>

          <h1 className="mt-5 font-display text-[48px] sm:text-[58px] lg:text-[68px] font-normal leading-[1.06] tracking-[-0.01em] text-[#16201a]">
            Where Style
            <br />
            Meets <em className="italic text-[#0b4c25] font-normal">Your Story</em>
          </h1>

          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.7] text-[#3a3f38] max-w-[430px] font-light">
            Thoughtfully chosen clothing that feels as good as it looks, from daily
            wear to festive favourites.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#0b4c25] text-white text-[11px] font-medium uppercase tracking-[0.24em] hover:bg-[#176538] transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center justify-center px-7 py-4 border border-[#b79456] bg-[#fbf9f4]/45 text-[#0b4c25] text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-[#0b4c25] hover:text-white hover:border-[#0b4c25] transition-colors"
            >
              Explore Collections
            </Link>
          </div>

          <ul className="mt-9 space-y-2.5">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[13px] md:text-[14px] text-[#3a3f38] tracking-[0.02em]"
              >
                <span className="text-[#9a742e] text-xs" aria-hidden="true">
                  ✦
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
