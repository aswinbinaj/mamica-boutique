import Link from "next/link";
import Image from "next/image";

export function FestiveEditBanner() {
  return (
    <section className="w-full bg-[#fbf9f4]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-stretch">
        {/* Left Image */}
        <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[620px] bg-[#efebe2] overflow-hidden">
          <Image
            src="/images/home/festive-edit.jpg"
            alt="Luxury silk sarees arranged on a brushed gold rail inside Mamica Boutique"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>

        {/* Right Framed Editorial Box */}
        <div className="p-6 sm:p-10 lg:p-14 xl:p-16 flex items-center justify-center bg-[#fbf9f4]">
          <div className="w-full h-full border border-[#b79456]/45 p-8 sm:p-12 lg:p-14 flex flex-col justify-center items-start bg-[#fbf9f4]">
            <p className="eyebrow-rule text-[#806230]">The Festive Edit</p>

            <h2 className="mt-5 font-display text-[38px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] text-[#16201a]">
              Dressed for the{" "}
              <em className="italic text-[#0b4c25] font-normal">Occasion</em>
            </h2>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#474b43] font-light max-w-md">
              Rich colours and graceful silhouettes for celebrations, gatherings and
              everything in between.
            </p>

            <Link
              href="/featured"
              className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-[#0b4c25] text-white text-[11px] font-medium uppercase tracking-[0.24em] hover:bg-[#176538] transition-colors"
            >
              Explore the Edit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
