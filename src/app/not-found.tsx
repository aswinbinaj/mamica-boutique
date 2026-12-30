import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#fbf9f4] py-24 md:py-32 px-5 text-center">
      <p className="eyebrow-rule text-[#806230]">404 Error</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl text-[#16201a]">
        Page Not Found
      </h1>
      <p className="mt-4 text-sm text-[#474b43] max-w-md mx-auto leading-relaxed">
        The piece or page you are looking for may have moved or is no longer available.
        Explore our curated collections instead.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538]"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="px-8 py-3.5 border border-[#b79456] text-[#0b4c25] text-xs uppercase tracking-[0.22em] hover:bg-[#0b4c25] hover:text-white transition-colors"
        >
          Shop Collection
        </Link>
      </div>
    </div>
  );
}
